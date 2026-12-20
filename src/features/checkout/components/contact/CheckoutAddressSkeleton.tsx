import { Skeleton } from '@/shared/components/ui/skeleton';

const CheckoutAddressSkeleton = () => (
  <div
    className="space-y-4 rounded-md border border-dashed border-border p-4"
    role="status"
    aria-live="polite"
  >
    <div className="flex items-center gap-2">
      <Skeleton className="h-4 w-4 rounded-full" />
      <span className="text-base text-muted-foreground">Buscando endereço pelo CEP...</span>
    </div>
    <div className="grid gap-4 sm:grid-cols-[1fr_120px]" aria-hidden="true">
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-11 w-full" />
    </div>
    <div className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-11 w-full" />
    </div>
    <div className="grid gap-4 sm:grid-cols-[1fr_100px]" aria-hidden="true">
      <Skeleton className="h-11 w-full" />
      <Skeleton className="h-11 w-full" />
    </div>
  </div>
);

export default CheckoutAddressSkeleton;
