import { InvoiceForm } from '@/components/invoices/invoice-form';

export default function NewInvoicePage() {
  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-6">New Invoice</h1>
      <InvoiceForm />
    </div>
  );
}
