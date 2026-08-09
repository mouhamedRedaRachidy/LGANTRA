import type * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { Check, Clock, FlaskConical, ShieldAlert } from 'lucide-react';

import { cn } from '@/lib/utils';
import { badgeVariants } from '@/components/ui/badge';

export interface StatusBadgeProps
    extends VariantProps<typeof badgeVariants> {
    className?: string;
    children: React.ReactNode;
}

export function StatusBadge({
    className,
    children,
    ...props
}: StatusBadgeProps) {
    return (
        <span
            className={cn(badgeVariants({ variant: 'outline' }), className)}
            {...props}
        >
            {children}
        </span>
    );
}

export function DemoBadge({ className }: { className?: string }) {
    return (
        <StatusBadge className={cn('bg-warning/10 text-warning-foreground border-warning/40', className)}>
            <FlaskConical aria-hidden="true" />
            بيانات تجريبية
        </StatusBadge>
    );
}

export function SimulatedBadge({ className }: { className?: string }) {
    return (
        <StatusBadge className={cn('bg-warning/10 text-warning-foreground border-warning/40', className)}>
            <FlaskConical aria-hidden="true" />
            محاكى
        </StatusBadge>
    );
}

export function StaleBadge({ className }: { className?: string }) {
    return (
        <StatusBadge className={cn('bg-warning/10 text-warning-foreground border-warning/40', className)}>
            <Clock aria-hidden="true" />
            قديم
        </StatusBadge>
    );
}

export function ValidBadge({ className }: { className?: string }) {
    return (
        <StatusBadge className={cn('bg-success/10 text-success-foreground border-success/40', className)}>
            <Check aria-hidden="true" />
            سليم
        </StatusBadge>
    );
}

export function InvalidBadge({ className }: { className?: string }) {
    return (
        <StatusBadge className={cn('bg-destructive/10 text-destructive border-destructive/40', className)}>
            <ShieldAlert aria-hidden="true" />
            غير سليم
        </StatusBadge>
    );
}
