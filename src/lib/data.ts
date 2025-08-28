import type { Client, Invoice, InvoiceLineItem, InvoiceStatus } from './types';

export const clients: Client[] = [
  {
    id: '1',
    name: 'Innovate Inc.',
    email: 'contact@innovateinc.com',
    phone: '555-0101',
    address: '123 Innovation Drive, Tech City, 12345',
    gstin: '29AABBCCDD12E1Z5',
  },
  {
    id: '2',
    name: 'Solutions Corp.',
    email: 'support@solutionscorp.com',
    phone: '555-0102',
    address: '456 Solution Avenue, Business Bay, 67890',
    gstin: '29AABBCCDD12E1Z6',
  },
  {
    id: '3',
    name: 'Quantum Creations',
    email: 'hello@quantumcreations.com',
    phone: '555-0103',
    address: '789 Quantum Road, Creative Circle, 54321',
    gstin: '29AABBCCDD12E1Z7',
  },
  {
    id: '4',
    name: 'Apex Enterprises',
    email: 'admin@apexenterprises.com',
    phone: '555-0104',
    address: '101 Apex Lane, Summit City, 13579',
    gstin: '29AABBCCDD12E1Z8',
  },
  {
    id: '5',
    name: 'Nexus Group',
    email: 'info@nexusgroup.net',
    phone: '555-0105',
    address: '212 Nexus Boulevard, Connection Point, 24680',
    gstin: '29AABBCCDD12E1Z9',
  },
];

const generateLineItems = (count: number): { lineItems: InvoiceLineItem[], subtotal: number } => {
  const lineItems: InvoiceLineItem[] = [];
  let subtotal = 0;
  for (let i = 1; i <= count; i++) {
    const quantity = Math.floor(Math.random() * 5) + 1;
    const rate = Math.floor(Math.random() * 200) + 50;
    const amount = quantity * rate;
    lineItems.push({
      id: `${i}`,
      description: `Service or Product ${i}`,
      quantity,
      rate,
    });
    subtotal += amount;
  }
  return { lineItems, subtotal };
};

const calculateTotal = (subtotal: number, tax: number, discount: number) => {
  const taxAmount = subtotal * (tax / 100);
  const discountAmount = subtotal * (discount / 100);
  return subtotal + taxAmount - discountAmount;
};

const statuses: InvoiceStatus[] = ['Paid', 'Sent', 'Overdue', 'Draft'];

export const invoices: Invoice[] = Array.from({ length: 15 }, (_, i) => {
  const client = clients[i % clients.length];
  const { lineItems, subtotal } = generateLineItems(Math.floor(Math.random() * 4) + 2);
  const tax = 18;
  const discount = Math.random() > 0.5 ? 10 : 0;
  const total = calculateTotal(subtotal, tax, discount);
  const date = new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000);
  const dueDate = new Date(date.getTime() + 15 * 24 * 60 * 60 * 1000);
  
  return {
    id: `INV-00${i + 1}`,
    invoiceNumber: `INV-00${i + 1}`,
    client,
    date: date.toISOString().split('T')[0],
    dueDate: dueDate.toISOString().split('T')[0],
    lineItems,
    status: statuses[i % statuses.length],
    subtotal,
    tax,
    discount,
    total,
    notes: 'Thank you for your business.',
  };
});
