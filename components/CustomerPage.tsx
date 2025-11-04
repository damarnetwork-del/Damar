import React from 'react';
import { Customer } from '../types';
import CustomerForm from './CustomerForm';
import CustomerList from './CustomerList';

interface CustomerPageProps {
  customers: Customer[];
  editingCustomer: Customer | null;
  onAddCustomer: (customerData: Pick<Customer, 'name' | 'fee'>) => void;
  onUpdateCustomer: (updatedCustomerData: Pick<Customer, 'id' | 'name' | 'fee'>) => void;
  onCancelEdit: () => void;
  onDeleteCustomer: (id: string) => void;
  onSetEditingCustomer: (customer: Customer) => void;
  onToggleCustomerPaidStatus: (id: string) => void;
  onResetAllPayments: () => void;
}

const CustomerPage: React.FC<CustomerPageProps> = ({
  customers,
  editingCustomer,
  onAddCustomer,
  onUpdateCustomer,
  onCancelEdit,
  onDeleteCustomer,
  onSetEditingCustomer,
  onToggleCustomerPaidStatus,
  onResetAllPayments
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 space-y-8">
        <CustomerForm 
          onAddCustomer={onAddCustomer} 
          editingCustomer={editingCustomer}
          onUpdateCustomer={onUpdateCustomer}
          onCancelEdit={onCancelEdit}
        />
      </div>
      <div className="lg:col-span-2 space-y-8">
        <CustomerList 
          customers={customers} 
          onDeleteCustomer={onDeleteCustomer}
          onSetEditingCustomer={onSetEditingCustomer}
          onToggleCustomerPaidStatus={onToggleCustomerPaidStatus}
          onResetAllPayments={onResetAllPayments}
        />
      </div>
    </div>
  );
};

export default CustomerPage;
