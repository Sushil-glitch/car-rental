import { Inbox } from 'lucide-react';

export default function EmptyState({ icon: Icon = Inbox, title = 'Nothing here yet', message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-borderClr dark:border-slate-700 py-16 px-6 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Icon size={26} />
      </div>
      <h3 className="text-lg font-semibold text-darkText dark:text-white">{title}</h3>
      {message && <p className="body-muted max-w-sm text-sm">{message}</p>}
      {action}
    </div>
  );
}
