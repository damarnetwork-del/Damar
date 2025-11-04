import React, { useState, useEffect } from 'react';
import { Customer } from '../types';

interface CustomerFormProps {
  onAddCustomer: (customer: Pick<Customer, 'name' | 'fee'>) => void;
  editingCustomer: Customer | null;
  onUpdateCustomer: (customer: Pick<Customer, 'id' | 'name' | 'fee'>) => void;
  onCancelEdit: () => void;
}

const CustomerForm: React.FC<CustomerFormProps> = ({ onAddCustomer, editingCustomer, onUpdateCustomer, onCancelEdit }) => {
  const [name, setName] = useState('');
  const [fee, setFee] = useState('');

  const isEditing = !!editingCustomer;

  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name);
      setFee(editingCustomer.fee.toString());
    } else {
      resetForm();
    }
  }, [editingCustomer]);

  const resetForm = () => {
    setName('');
    setFee('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !fee) {
        alert("Harap isi semua kolom.");
        return;
    }
    
    const customerData = {
      name,
      fee: parseFloat(fee),
    };

    if (isEditing) {
        onUpdateCustomer({ ...customerData, id: editingCustomer.id });
    } else {
        onAddCustomer(customerData);
        resetForm();
    }
  };
  
  const inputClasses = "mt-1 block w-full px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-xl font-bold mb-5 text-gray-800">{isEditing ? 'Edit Pelanggan' : 'Tambah Pelanggan Baru'}</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-600">Nama Pelanggan</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
            placeholder="cth: John Doe"
            required
          />
        </div>
        <div>
          <label htmlFor="fee" className="block text-sm font-medium text-gray-600">Iuran Bulanan (IDR)</label>
          <input
            type="number"
            id="fee"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            className={inputClasses}
            placeholder="cth: 150000"
            required
            min="0"
          />
        </div>
        
        <div className={`flex gap-3 ${isEditing ? 'flex-row' : 'flex-col'}`}>
          <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            {isEditing ? 'Simpan Perubahan' : 'Tambah Pelanggan'}
          </button>
          {isEditing && (
            <button type="button" onClick={onCancelEdit} className="w-full bg-gray-200 text-gray-700 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400 transition-colors duration-200">
              Batal
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default CustomerForm;