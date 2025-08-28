import { ClientsTable } from '@/components/clients/clients-table';

export default function ClientsPage() {
  return (
    <div>
      <h1 className="text-3xl font-headline font-bold mb-6">Clients</h1>
      <ClientsTable />
    </div>
  );
}
