import { Link, useParams } from 'react-router-dom';
import * as React from 'react';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { toast } from 'sonner';

import { StatusBadge } from '@/components/status-badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useData } from '@/data/store';
import { consolidationDetail as seededDetail } from '@/data/mock-data';
import type { UnderMinimumCandidate } from '@/data/types';
import { formatCasablancaDateTime } from '@/lib/utils';

export default function ConsolidationShowPage() {
    const { cycleId } = useParams();
    const { consolidation, orders } = useData();
    const cycle =
        consolidation && consolidation.id === cycleId
            ? consolidation
            : seededDetail;

    const [resolved, setResolved] = React.useState<Record<string, 'approved' | 'excluded'>>({});
    const [selectedGroupId, setSelectedGroupId] = React.useState<string | null>(null);

    const groupOrders = selectedGroupId
        ? orders.filter((o) => o.status === 'grouped')
        : [];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <Link
                        to="/staff/consolidations"
                        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft aria-hidden="true" className="rtl:-scale-x-100 size-4" />
                        التجميعات
                    </Link>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                        الدورة {cycle.id}
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        تاريخ الخدمة {cycle.serviceDate} · محرك {cycle.trigger}
                    </p>
                </div>
                <StatusBadge className="bg-success/10 text-success-foreground border-success/40">
                    {cycle.reconciliationStatus}
                </StatusBadge>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>ملخص الدورة</CardTitle>
                </CardHeader>
                <CardContent>
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">القطع</dt>
                            <dd>{formatCasablancaDateTime(cycle.cutoff)}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">الحالة</dt>
                            <dd className="capitalize">{cycle.status}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">طلبات المصدر</dt>
                            <dd>{cycle.sourceOrders} · {cycle.sourceKg} كغ</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">المشمول</dt>
                            <dd>{cycle.includedOrders} · {cycle.includedKg} كغ</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">المستثنى</dt>
                            <dd>{cycle.excludedOrders}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">الفارق</dt>
                            <dd>0.00 كغ</dd>
                        </div>
                    </dl>
                </CardContent>
            </Card>

            {cycle.candidates.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>بانتظار القرارات</CardTitle>
                        <CardDescription>
                            مرشحين تحت الحد الأدنى لهاذ الدورة. الموافقة كتحافظ
                            عليهم فالتشغيل؛ الاستثناء كيبقي الطلبات
                            مؤكدة للمتابعة.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {cycle.candidates.map((candidate: UnderMinimumCandidate) => {
                            const decision = resolved[candidate.id];
                            return (
                                <div
                                    key={candidate.id}
                                    className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
                                >
                                    <div className="min-w-0">
                                        <p className="font-medium">
                                            {candidate.crop} ·{' '}
                                            {candidate.channel.toUpperCase()} ·{' '}
                                            {candidate.zone}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            {candidate.orderCount} طلب ·{' '}
                                            {candidate.quantityKg} كغ (الحد الأدنى{' '}
                                            {candidate.minimumKg} كغ) · المجموع
                                            التجاري {candidate.commercialTotal.formatted}
                                        </p>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-sm text-muted-foreground">
                                            تقدير تخصيص التوصيل{' '}
                                            {candidate.estimatedDeliveryAllocation.formatted}
                                        </span>
                                        {decision === undefined && (
                                            <>
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button size="sm">
                                                            وافق
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>نوافق على هاد المجموعة؟</DialogTitle>
                                                            <DialogDescription>
                                                                المجموعة كيبقى فيها هاد التشغيل ديال التجميع.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <DialogFooter>
                                                            <Button
                                                                onClick={() => {
                                                                    setResolved((prev) => ({
                                                                        ...prev,
                                                                        [candidate.id]: 'approved',
                                                                    }));
                                                                    toast.success('تمت الموافقة على المرشح');
                                                                }}
                                                            >
                                                                أكد
                                                            </Button>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>
                                                <Dialog>
                                                    <DialogTrigger asChild>
                                                        <Button size="sm" variant="outline">
                                                            استبعد
                                                        </Button>
                                                    </DialogTrigger>
                                                    <DialogContent>
                                                        <DialogHeader>
                                                            <DialogTitle>نستبعد هاد المجموعة؟</DialogTitle>
                                                            <DialogDescription>
                                                                الطلبات المصدرية كيبقاو مؤكدين وكيحتاجو
                                                                متابعة.
                                                            </DialogDescription>
                                                        </DialogHeader>
                                                        <DialogFooter>
                                                            <Button
                                                                variant="destructive"
                                                                onClick={() => {
                                                                    setResolved((prev) => ({
                                                                        ...prev,
                                                                        [candidate.id]: 'excluded',
                                                                    }));
                                                                    toast.success('تم استبعاد المرشح');
                                                                }}
                                                            >
                                                                أكد الاستبعاد
                                                            </Button>
                                                        </DialogFooter>
                                                    </DialogContent>
                                                </Dialog>
                                            </>
                                        )}
                                        {decision === 'approved' && (
                                            <StatusBadge className="bg-success/10 text-success-foreground border-success/40">
                                                <CheckCircle2 aria-hidden="true" className="size-3" />
                                                مقبول
                                            </StatusBadge>
                                        )}
                                        {decision === 'excluded' && (
                                            <StatusBadge className="bg-warning/10 text-warning-foreground border-warning/40">
                                                <XCircle aria-hidden="true" className="size-3" />
                                                مستبعد
                                            </StatusBadge>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </CardContent>
                </Card>
            )}

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>متطلبات التوريد</CardTitle>
                        <CardDescription>
                            شنو كتحتاج المنصة من الفلاحين.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table aria-label="متطلبات التوريد">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>المرجع</TableHead>
                                        <TableHead>المنتج</TableHead>
                                        <TableHead>المطلوب</TableHead>
                                        <TableHead>الحالة</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {cycle.procurementRequirements.map((req) => (
                                        <TableRow key={req.reference}>
                                            <TableCell className="font-mono">{req.reference}</TableCell>
                                            <TableCell>{req.product}</TableCell>
                                            <TableCell>{req.requiredKg} كغ</TableCell>
                                            <TableCell className="capitalize">{req.status}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>مجموعات التوصيل</CardTitle>
                        <CardDescription>
                            اختار مجموعة باش تشوف الطلبات المصدرية ديالها.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table aria-label="مجموعات التوصيل">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>القناة</TableHead>
                                        <TableHead>المنطقة</TableHead>
                                        <TableHead>الطلبات</TableHead>
                                        <TableHead>كغ</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {cycle.deliveryGroups.map((group) => (
                                        <TableRow
                                            key={group.id}
                                            className={
                                                selectedGroupId === group.id
                                                    ? 'bg-primary/5 cursor-pointer'
                                                    : 'cursor-pointer'
                                            }
                                            onClick={() =>
                                                setSelectedGroupId((prev) =>
                                                    prev === group.id ? null : group.id,
                                                )
                                            }
                                        >
                                            <TableCell>
                                                <Button variant="link" size="sm" className="p-0">
                                                    {group.channel.toUpperCase()}
                                                </Button>
                                            </TableCell>
                                            <TableCell>{group.zone}</TableCell>
                                            <TableCell>{group.orderCount}</TableCell>
                                            <TableCell>{group.totalKg} كغ</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {selectedGroupId !== null && (
                <Card>
                    <CardHeader>
                        <CardTitle>الطلبات المصدرية — {selectedGroupId}</CardTitle>
                        <CardDescription>
                            الطلبات المجمعة مع روابط لتفاصيل الطلب المصرح بها.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {groupOrders.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                ما كاين حتى طلبات مجمعة مسجلة فهاد الجلسة دابا.
                                شغّل التجميع باش تعمّر هاد المجموعة.
                            </p>
                        ) : (
                            <div className="overflow-x-auto">
                                <Table aria-label="الطلبات المصدرية">
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>المرجع</TableHead>
                                            <TableHead>القناة</TableHead>
                                            <TableHead>الكمية</TableHead>
                                            <TableHead>المجموع</TableHead>
                                            <TableHead className="text-end">التفاصيل</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {groupOrders.map((order) => (
                                            <TableRow key={order.reference}>
                                                <TableCell className="font-mono">{order.reference}</TableCell>
                                                <TableCell>{order.channel.toUpperCase()}</TableCell>
                                                <TableCell>{order.quantityKg} كغ</TableCell>
                                                <TableCell>{order.total.formatted}</TableCell>
                                                <TableCell className="text-end">
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link to={`/staff/orders/${order.reference}`}>
                                                            شوف
                                                        </Link>
                                                    </Button>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
