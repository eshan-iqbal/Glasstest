import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { invoices } from '@/lib/data';

export function RecentInvoices() {
  const recentInvoices = invoices.slice(0, 5);

  return (
    <div className="space-y-8">
      {recentInvoices.map((invoice) => (
        <div className="flex items-center" key={invoice.id}>
          <Avatar className="h-9 w-9">
             <AvatarImage src={`https://i.pravatar.cc/40?u=${invoice.client.email}`} alt="Avatar" data-ai-hint="people" />
            <AvatarFallback>{invoice.client.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{invoice.client.name}</p>
            <p className="text-sm text-muted-foreground">{invoice.client.email}</p>
          </div>
          <div className="ml-auto font-medium">+${invoice.total.toFixed(2)}</div>
        </div>
      ))}
    </div>
  );
}
