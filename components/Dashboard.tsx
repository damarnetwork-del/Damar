import React, { useState, useMemo } from 'react';
import { Transaction, TransactionType, User, Customer } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import Summary from './Summary';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import ProfitSharing from './ProfitSharing';
import Chart, { ChartDataPoint } from './Chart';
import MonthlySummary from './MonthlySummary';
import CustomerPage from './CustomerPage';
import InvoicePage from './InvoicePage';
import CashIcon from './icons/CashIcon';
import UsersIcon from './icons/UsersIcon';
import InvoiceIcon from './icons/InvoiceIcon';
import LogoutIcon from './icons/LogoutIcon';
import Filter, { Filters } from './Filter';
import CategoryChart from './CategoryChart';

interface DashboardProps {
    currentUser: User;
    onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ currentUser, onLogout }) => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [customers, setCustomers] = useLocalStorage<Customer[]>('customers', []);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [activeView, setActiveView] = useState<'transactions' | 'customers' | 'invoice'>('transactions');
  const [filters, setFilters] = useState<Filters>({
    dateFrom: '',
    dateTo: '',
    type: 'all',
    description: '',
  });

  const handleFilterChange = <K extends keyof Filters>(key: K, value: Filters[K]) => {
      setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
      setFilters({
          dateFrom: '',
          dateTo: '',
          type: 'all',
          description: '',
      });
  };

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: new Date().getTime().toString(),
    };
    setTransactions(prevTransactions => [newTransaction, ...prevTransactions]);
  };
  
  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prevTransactions => 
      prevTransactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t)
    );
    setEditingTransaction(null);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prevTransactions => prevTransactions.filter(t => t.id !== id));
  };
  
  const handleSetEditingTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setActiveView('transactions'); // Switch to transaction view if editing is initiated from another tab
    // Scroll to the form might be a good UX improvement here
    const form = document.getElementById('transaction-form-anchor');
    form?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleCancelEditTransaction = () => {
    setEditingTransaction(null);
  };
  
  // Customer Management Logic
  const addCustomer = (customerData: Pick<Customer, 'name' | 'fee'>) => {
    const newCustomer: Customer = {
      ...customerData,
      id: new Date().getTime().toString(),
      paid: false,
    };
    setCustomers(prevCustomers => [...prevCustomers, newCustomer]);
  };
  
  const updateCustomer = (updatedCustomerData: Pick<Customer, 'id' | 'name' | 'fee'>) => {
    setCustomers(prevCustomers => 
      prevCustomers.map(c => (c.id === updatedCustomerData.id ? { ...c, ...updatedCustomerData } : c))
    );
    setEditingCustomer(null);
  };

  const deleteCustomer = (id: string) => {
    setCustomers(prevCustomers => prevCustomers.filter(c => c.id !== id));
  };
  
  const toggleCustomerPaidStatus = (id: string) => {
    setCustomers(prevCustomers => {
      const customerToUpdate = prevCustomers.find(c => c.id === id);
      if (!customerToUpdate) return prevCustomers;
      const isNowPaid = !customerToUpdate.paid;
      if (isNowPaid) {
        addTransaction({
          description: `Iuran Bulanan - ${customerToUpdate.name}`,
          amount: customerToUpdate.fee,
          type: TransactionType.INCOME,
          category: 'Iuran',
          date: new Date().toISOString().split('T')[0],
        });
      }
      return prevCustomers.map(customer => {
        if (customer.id === id) {
          return {
            ...customer,
            paid: isNowPaid,
            lastPaymentDate: isNowPaid ? new Date().toISOString() : undefined,
          };
        }
        return customer;
      });
    });
  };
  
  const resetAllPayments = () => {
    setCustomers(prevCustomers => 
      prevCustomers.map(customer => ({
        ...customer,
        paid: false,
        lastPaymentDate: undefined,
      }))
    );
  };

  const handleSetEditingCustomer = (customer: Customer) => {
    setEditingCustomer(customer);
  };
  
  const handleCancelEditCustomer = () => {
    setEditingCustomer(null);
  };


  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) {
        income += t.amount;
      } else {
        expense += t.amount;
      }
    });
    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [transactions]);

  const sortedTransactions = useMemo(() => {
    return [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return sortedTransactions.filter(transaction => {
        const transactionDate = new Date(transaction.date);
        const dateFrom = filters.dateFrom ? new Date(filters.dateFrom) : null;
        const dateTo = filters.dateTo ? new Date(filters.dateTo) : null;
        
        if (dateFrom) {
            dateFrom.setHours(0, 0, 0, 0);
        }
        if (dateTo) {
            dateTo.setHours(23, 59, 59, 999);
        }

        const dateMatch = 
            (!dateFrom || transactionDate >= dateFrom) && 
            (!dateTo || transactionDate <= dateTo);
            
        const typeMatch = 
            filters.type === 'all' || transaction.type === filters.type;

        const descriptionMatch = 
            transaction.description.toLowerCase().includes(filters.description.toLowerCase());

        return dateMatch && typeMatch && descriptionMatch;
    });
  }, [sortedTransactions, filters]);

  const chartData = useMemo<ChartDataPoint[]>(() => {
    const aggregated: { [key: string]: { income: number; expense: number } } = {};

    [...transactions].forEach(t => {
        if (!aggregated[t.date]) {
            aggregated[t.date] = { income: 0, expense: 0 };
        }
        if (t.type === TransactionType.INCOME) {
            aggregated[t.date].income += t.amount;
        } else {
            aggregated[t.date].expense += t.amount;
        }
    });

    const sortedAggregatedData = Object.keys(aggregated)
        .map(date => ({
            date,
            income: aggregated[date].income,
            expense: aggregated[date].expense,
        }))
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    return sortedAggregatedData.slice(-30);
  }, [transactions]);
  
  const tabBaseClasses = "flex items-center justify-center font-semibold px-4 py-3 border-b-2 transition-colors duration-200 text-sm sm:text-base";
  const activeTabClasses = "border-indigo-600 text-indigo-700";
  const inactiveTabClasses = "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300";


  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
      <header className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Sirekap DGN</h1>
                    <p className="text-indigo-200 mt-1">Catat dan kelola keuangan Anda dengan mudah.</p>
                </div>
                <div className="flex items-center space-x-3 sm:space-x-4">
                    <span className="text-sm font-medium text-right">
                        Selamat datang,<br/>
                        <span className="font-bold text-base">{currentUser.username}</span>
                    </span>
                    <button 
                        onClick={onLogout}
                        className="flex items-center gap-2 bg-indigo-500/80 text-white font-semibold py-2 px-3 sm:px-4 rounded-lg hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-indigo-700 focus:ring-white transition-colors duration-200"
                        aria-label="Keluar"
                    >
                        <LogoutIcon />
                        <span className="hidden sm:inline">Keluar</span>
                    </button>
                </div>
            </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
            <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-2 sm:space-x-6" aria-label="Tabs">
                    <button
                        onClick={() => setActiveView('transactions')}
                        className={`${tabBaseClasses} ${activeView === 'transactions' ? activeTabClasses : inactiveTabClasses}`}
                    >
                        <CashIcon />
                        <span>Transaksi</span>
                    </button>
                    <button
                        onClick={() => setActiveView('customers')}
                        className={`${tabBaseClasses} ${activeView === 'customers' ? activeTabClasses : inactiveTabClasses}`}
                    >
                        <UsersIcon />
                        <span>Pelanggan</span>
                    </button>
                    <button
                        onClick={() => setActiveView('invoice')}
                        className={`${tabBaseClasses} ${activeView === 'invoice' ? activeTabClasses : inactiveTabClasses}`}
                    >
                        <InvoiceIcon />
                        <span>Faktur</span>
                    </button>
                </nav>
            </div>
        </div>
        
        {activeView === 'transactions' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 space-y-8" id="transaction-form-anchor">
                <Summary totalIncome={totalIncome} totalExpense={totalExpense} balance={balance} />
                <TransactionForm 
                    onAddTransaction={addTransaction} 
                    editingTransaction={editingTransaction}
                    onUpdateTransaction={updateTransaction}
                    onCancelEdit={handleCancelEditTransaction}
                />
                <ProfitSharing balance={balance} />
                <MonthlySummary transactions={transactions} />
            </div>

            <div className="lg:col-span-2 space-y-8">
                <Chart data={chartData} />
                <CategoryChart transactions={transactions} />
                <Filter
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onResetFilters={handleResetFilters}
                />
                <TransactionList 
                transactions={filteredTransactions} 
                onDeleteTransaction={deleteTransaction}
                onSetEditingTransaction={handleSetEditingTransaction}
                />
            </div>
            </div>
        )}

        {activeView === 'customers' && (
            <CustomerPage 
                customers={customers}
                editingCustomer={editingCustomer}
                onAddCustomer={addCustomer}
                onUpdateCustomer={updateCustomer}
                onCancelEdit={handleCancelEditCustomer}
                onDeleteCustomer={deleteCustomer}
                onSetEditingCustomer={handleSetEditingCustomer}
                onToggleCustomerPaidStatus={toggleCustomerPaidStatus}
                onResetAllPayments={resetAllPayments}
            />
        )}
        
        {activeView === 'invoice' && (
            <InvoicePage customers={customers} />
        )}


      </main>
      
      <footer className="text-center py-8 mt-8">
        <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Sirekap Damar Global Network. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
