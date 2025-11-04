
import React, { useState, useMemo } from 'react';
import { Customer } from '../types';
import TrashIcon from './icons/TrashIcon';
import EditIcon from './icons/EditIcon';
import ConfirmDialog from './ConfirmDialog';

interface CustomerListProps {
  customers: Customer[];
  onDeleteCustomer: (id: string) => void;
  onSetEditingCustomer: (customer: Customer) => void;
  onToggleCustomerPaidStatus: (id: string) => void;
  onResetAllPayments: () => void;
}

const CustomerList: React.FC<CustomerListProps> = ({ customers, onDeleteCustomer, onSetEditingCustomer, onToggleCustomerPaidStatus, onResetAllPayments }) => {
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState<string | null>(null);

  const handleOpenDeleteConfirm = (id: string) => {
    setCustomerToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleCloseDeleteConfirm = () => {
    setCustomerToDelete(null);
    setIsDeleteConfirmOpen(false);
  };

  const handleConfirmDelete = () => {
    if (customerToDelete) {
      onDeleteCustomer(customerToDelete);
    }
    handleCloseDeleteConfirm();
  };

  const handleOpenResetConfirm = () => {
    setIsResetConfirmOpen(true);
  };

  const handleCloseResetConfirm = () => {
    setIsResetConfirmOpen(false);
  };

  const handleConfirmReset = () => {
    onResetAllPayments();
    handleCloseResetConfirm();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };

  const sortedCustomers = useMemo(() => {
    return [...customers].sort((a, b) => a.name.localeCompare(b.name));
  }, [customers]);

  const summary = useMemo(() => {
    const paidCustomers = customers.filter(c => c.paid);
    const totalCollected = paidCustomers.reduce((acc, customer) => acc + customer.fee, 0);
    const totalExpected = customers.reduce((acc, customer) => acc + customer.fee, 0);
    return {
      paidCount: paidCustomers.length,
      unpaidCount: customers.length - paidCustomers.length,
      totalCollected,
      totalExpected,
    };
  }, [customers]);

  const SummaryCard: React.FC<{ title: string; value: string | number; colorClass?: string }> = ({ title, value, colorClass = 'text-gray-800' }) => (
    <div className="bg-gray-100 p-3 rounded-lg text-center">
        <p className="text-sm text-gray-500">{title}</p>
        <p className={`text-lg font-bold ${colorClass}`}>{value}</p>
    </div>
  );

  return (
    <>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Ringkasan Pembayaran</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <SummaryCard title="Sudah Bayar" value={summary.paidCount} colorClass="text-green-600" />
            <SummaryCard title="Belum Bayar" value={summary.unpaidCount} colorClass="text-red-600" />
            <SummaryCard title="Terkumpul" value={formatCurrency(summary.totalCollected)} colorClass="text-indigo-600" />
            <SummaryCard title="Total Iuran" value={formatCurrency(summary.totalExpected)} />
        </div>

        <div className="flex justify-between items-center mb-5 border-t pt-5">
          <h2 className="text-xl font-bold text-gray-800">Daftar Pelanggan</h2>
          {customers.length > 0 && (
            <button 
                onClick={handleOpenResetConfirm}
                className="bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-lg hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200 text-sm"
            >
                Reset Status
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          {sortedCustomers.length === 0 ? (
            <p className="text-center text-gray-500 py-12">Belum ada pelanggan.</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {sortedCustomers.map(customer => (
                  <li key={customer.id} className={`py-3 transition-colors rounded-lg px-2 -mx-2 ${customer.paid ? 'bg-green-50' : 'hover:bg-gray-50'}`}>
                    <div className="flex items-center justify-between space-x-4">
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                            <input
                                type="checkbox"
                                checked={customer.paid ?? false}
                                onChange={() => onToggleCustomerPaidStatus(customer.id)}
                                aria-label={`Tandai ${customer.name} sebagai lunas`}
                                className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                                <p className={`font-semibold text-gray-800 truncate ${customer.paid ? 'line-through text-gray-500' : ''}`}>{customer.name}</p>
                                <p className="text-sm text-gray-500">Iuran: {formatCurrency(customer.fee)}</p>
                                {customer.paid && customer.lastPaymentDate && (
                                    <p className="text-xs text-green-700 font-medium">Lunas pada: {formatDate(customer.lastPaymentDate)}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center space-x-1 flex-shrink-0">
                        <button
                            onClick={() => onSetEditingCustomer(customer)}
                            className="text-gray-400 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-full p-2 transition-colors duration-200"
                            aria-label={`Edit ${customer.name}`}
                        >
                            <EditIcon />
                        </button>
                        <button
                            onClick={() => handleOpenDeleteConfirm(customer.id)}
                            className="text-gray-400 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 rounded-full p-2 transition-colors duration-200"
                            aria-label={`Hapus ${customer.name}`}
                        >
                            <TrashIcon />
                        </button>
                        </div>
                    </div>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
      <ConfirmDialog
        isOpen={isDeleteConfirmOpen}
        onClose={handleCloseDeleteConfirm}
        onConfirm={handleConfirmDelete}
        title="Konfirmasi Hapus Pelanggan"
        message="Apakah Anda yakin ingin menghapus pelanggan ini? Tindakan ini tidak dapat diurungkan."
      />
      <ConfirmDialog
        isOpen={isResetConfirmOpen}
        onClose={handleCloseResetConfirm}
        onConfirm={handleConfirmReset}
        title="Konfirmasi Reset Pembayaran"
        message="Apakah Anda yakin ingin mereset status pembayaran semua pelanggan menjadi 'Belum Bayar'? Ini biasanya dilakukan di awal periode baru."
      />
    </>
  );
};

export default CustomerList;
