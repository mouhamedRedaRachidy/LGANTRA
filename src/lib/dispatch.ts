import type { DispatchStatus } from '@/data/types';

export const statusStyle: Record<
    DispatchStatus,
    { label: string; className: string }
> = {
    ready: {
        label: 'Ready',
        className: 'bg-secondary/60 text-foreground border-border',
    },
    submitted: {
        label: 'Submitted',
        className: 'bg-primary/10 text-primary border-primary/40',
    },
    accepted: {
        label: 'Accepted',
        className: 'bg-primary/10 text-primary border-primary/40',
    },
    picked_up: {
        label: 'Picked up',
        className: 'bg-warning/10 text-warning-foreground border-warning/40',
    },
    delivered: {
        label: 'Delivered',
        className: 'bg-success/10 text-success-foreground border-success/40',
    },
    failed: {
        label: 'Failed',
        className: 'bg-destructive/10 text-destructive border-destructive/40',
    },
};
