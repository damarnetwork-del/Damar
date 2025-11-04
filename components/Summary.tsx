import React from 'react';
import IncomeIcon from './icons/IncomeIcon';
import ExpenseIcon from './icons/ExpenseIcon';
import BalanceIcon from './icons/BalanceIcon';


interface SummaryProps {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

const Summary: React.FC<SummaryProps> = ({ totalIncome, totalExpense, balance }) => {
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const SummaryCard: React.FC<{ icon: React.ReactNode; title: string; amount: number; colorClass: string }> = ({ icon, title, amount, colorClass }) => (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 flex items-center space-x-4">
      <div className={`p-3 rounded-full ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold text-gray-800">{formatCurrency(amount)}</p>
      </div>
    </div>
  );

  return (
    <div>
        <h2 className="text-lg font-bold mb-4 text-gray-700 px-1">Ringkasan Keuangan</h2>
        <div className="space-y-4">
            <SummaryCard 
                icon={<IncomeIcon />}
                title="Total Pemasukan"
                amount={totalIncome}
                colorClass="bg-green-100 text-green-700"
            />
            <SummaryCard 
                icon={<ExpenseIcon />}
                title="Total Pengeluaran"
                amount={totalExpense}
                colorClass="bg-red-100 text-red-700"
            />
            <SummaryCard 
                icon={<BalanceIcon />}
                title="Laba / Rugi"
                amount={balance}
                colorClass="bg-indigo-100 text-indigo-700"
            />
        </div>
    </div>
  );
};

export default Summary;