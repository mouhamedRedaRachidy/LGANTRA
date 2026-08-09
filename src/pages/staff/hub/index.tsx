import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, CheckCircle2, PackageCheck, PackageX, Plus, Truck, XCircle } from 'lucide-react';

import { FadeIn } from '@/components/motion';
import { StatusBadge } from '@/components/status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { hubReceipts, procurementRequirements } from '@/data/mock-data';
import { useData } from '@/data/store';
import type { HubReceipt } from '@/data/types';
import { cn } from '@/lib/utils';

const receiptStatusStyle: Record<
    HubReceipt['status'],
    { label: string; className: string }
> = {
    draft: {
        label: 'مسودة',
        className: 'bg-secondary/60 text-foreground border-border',
    },
    received: {
        label: 'مستلم',
        className: 'bg-success/10 text-success-foreground border-success/40',
    },
    reconciled: {
        label: 'مطابق',
        className: 'bg-primary/10 text-primary border-primary/40',
    },
};

export default function HubIndexPage() {
    const { hub } = useData();
    const stockCards = [
        { icon: PackageCheck, label: 'مستلم', value: hub.receivedKg, suffix: ' كغ', tone: 'text-primary' },
        { icon: XCircle, label: 'مرفوض', value: hub.rejectedKg, suffix: ' كغ', tone: 'text-destructive' },
        { icon: Boxes, label: 'متوفر', value: hub.availableKg, suffix: ' كغ', tone: 'text-primary' },
        { icon: PackageCheck, label: 'مخصص', value: hub.allocatedKg, suffix: ' كغ', tone: 'text-foreground' },
        { icon: PackageX, label: 'تالف', value: hub.damagedKg, suffix: ' كغ', tone: 'text-warning-foreground' },
        { icon: Truck, label: 'خرج', value: hub.dispatchedKg, suffix: ' كغ', tone: 'text-success-foreground' },
    ];
    return (
        <div className="flex flex-col gap-6">
            <FadeIn>
                <div>
                    <p className="text-sm text-muted-foreground">
                        ميكرو-هوب · تعبئة الطلبات
                    </p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                        قائمة شغل الهوب
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        استقبل، فرّز، خصّص، وحضّر المخزون. المدة المستهدفة أقل من
                        24 ساعة.
                    </p>
                </div>
            </FadeIn>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {stockCards.map((card) => (
                    <Card key={card.label}>
                        <CardHeader>
                            <card.icon aria-hidden="true" className={`size-5 ${card.tone}`} />
                            <CardDescription>{card.label}</CardDescription>
                            <CardTitle className="text-2xl">
                                {card.value}
                                {card.suffix}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                ))}
            </div>

            {hub.overdueReceiptCount > 0 && (
                <Card className="border-destructive/40">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-destructive">
                            <XCircle aria-hidden="true" className="size-4" />
                            {hub.overdueReceiptCount} إيصال متأخر
                        </CardTitle>
                        <CardDescription>
                            المنتوج كان خاصو يتستقبل. سجّل الإيصال باش تتسوى
                            متطلبات الشراء المتبقية.
                        </CardDescription>
                    </CardHeader>
                </Card>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>متطلبات الشراء المتبقية</CardTitle>
                    <CardDescription>
                        الأقدم باللول. استقبل المنتوج على هاد المتطلبات.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                    {procurementRequirements.map((req) => (
                        <div
                            key={req.reference}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
                        >
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                    <p className="font-mono font-medium">{req.reference}</p>
                                    <Badge variant="outline">{req.product}</Badge>
                                    {req.isOverdue && (
                                        <StatusBadge className="bg-destructive/10 text-destructive border-destructive/40">
                                            متأخر
                                        </StatusBadge>
                                    )}
                                </div>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {req.scope} · مطلوب {req.requiredKg} كغ ·{' '}
                                    {req.serviceDate}
                                </p>
                            </div>
                            <Button asChild>
                                <Link to={`/staff/hub/receive/${req.reference}`}>
                                    <Plus aria-hidden="true" />
                                    استقبل المنتوج
                                </Link>
                            </Button>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>إيصالات</CardTitle>
                    <CardDescription>
                        المراجع الآمنة، النطاق، الدرجات، الأوقات، كميات المخزون،
                        ومدة المعالجة.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table aria-label="إيصالات الهوب">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>المرجع</TableHead>
                                    <TableHead>المنتوج</TableHead>
                                    <TableHead>النطاق</TableHead>
                                    <TableHead>الفرز</TableHead>
                                    <TableHead>مستلم</TableHead>
                                    <TableHead>مقبول / مرفوض</TableHead>
                                    <TableHead>الحالة</TableHead>
                                    <TableHead className="text-end">مساحة العمل</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {hubReceipts.map((receipt) => (
                                    <TableRow key={receipt.reference}>
                                        <TableCell className="font-mono font-medium">
                                            {receipt.reference}
                                        </TableCell>
                                        <TableCell>{receipt.product}</TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {receipt.scope}
                                        </TableCell>
                                        <TableCell>{receipt.grade ?? '—'}</TableCell>
                                        <TableCell>
                                            {receipt.receivedAt
                                                ? receipt.receivedAt
                                                : 'ماشي مستلم'}
                                        </TableCell>
                                        <TableCell>
                                            {receipt.acceptedKg} / {receipt.rejectedKg} كغ
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                className={cn(
                                                    receiptStatusStyle[
                                                        receipt.status
                                                    ].className,
                                                )}
                                            >
                                                {receipt.status === 'received' && (
                                                    <CheckCircle2 aria-hidden="true" className="size-3" />
                                                )}
                                                {receiptStatusStyle[receipt.status].label}
                                            </StatusBadge>
                                        </TableCell>
                                        <TableCell className="text-end">
                                            <Button variant="ghost" size="sm" asChild>
                                                <Link to={`/staff/hub/receipt/${receipt.reference}`}>
                                                    شوف
                                                    <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
