import { InvoicesTable } from '@/components/invoices/invoices-table';

export default function InvoicesPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-6">Invoices</h1>
      <InvoicesTable />
    </div>
  );
}
