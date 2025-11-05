export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  proof?: string; // URL data base64 dari gambar bukti
  category?: string; // Kategori transaksi
}

export interface Customer {
  id: string;
  name: string;
  fee: number;
  paid: boolean;
  lastPaymentDate?: string;
}

export interface User {
  id: string;
  username: string;
  password: string;
}
