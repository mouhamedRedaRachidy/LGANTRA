import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatMAD(value: number, unit: 'kg' | 'total' = 'total'): string {
    const formatted = new Intl.NumberFormat('en-MA', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
    return unit === 'kg' ? `${formatted} درهم/كغ` : `${formatted} درهم`;
}

export function formatCasablancaDateTime(iso: string): string {
    return new Intl.DateTimeFormat('ar-MA', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Africa/Casablanca',
    }).format(new Date(iso));
}

export function formatCasablancaDate(iso: string): string {
    return new Intl.DateTimeFormat('ar-MA', {
        dateStyle: 'medium',
        timeZone: 'Africa/Casablanca',
    }).format(new Date(iso));
}

export function maskPhone(phone: string): string {
    if (phone.length < 7) return '••••••';
    return `${phone.slice(0, 4)} •••• ${phone.slice(-2)}`;
}
