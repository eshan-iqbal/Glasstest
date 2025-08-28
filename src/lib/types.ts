export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  gstin: string;
};

export type InvoiceLineItem = {
  id: string;
  description: string;
  quantity: number;
  rate: number;
};

export type InvoiceStatus = 'Draft' | 'Sent' | 'Paid' | 'Overdue';

export type Invoice = {
  id: string;
  invoiceNumber: string;
  client: Client;
  date: string;
  dueDate: string;
  lineItems: InvoiceLineItem[];
  status: InvoiceStatus;
  subtotal: number;
  tax: number; // as a percentage
  discount: number; // as a percentage
  total: number;
  notes?: string;
};
