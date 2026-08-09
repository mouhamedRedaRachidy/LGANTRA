import { Link, useParams } from 'react-router-dom';
import {
    ArrowLeft,
    CheckCircle2,
    MapPin,
    Phone,
    Truck,
    XCircle,
} from 'lucide-react';
import { toast } from 'sonner';

import { SimulatedBadge, StatusBadge } from '@/components/status-badge';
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
import type { DispatchStatus } from '@/data/types';
import { simulatedProviderNotice } from '@/lib/darija';
import { statusStyle } from '@/lib/dispatch';
import { cn } from '@/lib/utils';

const TRANSITIONS: {
    from: DispatchStatus[];
    to: DispatchStatus;
    label: string;
    description: string;
    destructive?: boolean;
}[] = [
    {
        from: ['ready'],
        to: 'submitted',
        label: 'إرسال للمزوّد',
        description: 'أكد المخطط واطلب عرض سعر للتوصيل.',
    },
    {
        from: ['submitted'],
        to: 'accepted',
        label: 'قبول عرض السعر',
        description: 'المزوّد قبل طلب التوصيل.',
    },
    {
        from: ['accepted'],
        to: 'picked_up',
        label: 'علّم الاستلام',
        description: 'السائق خذا المخزون المجهّز.',
    },
    {
        from: ['picked_up'],
        to: 'delivered',
        label: 'علّم توصّل',
        description: 'سجّل التوصيل الناجح. هادا هو الحالة النهائية.',
    },
    {
        from: ['submitted', 'accepted', 'picked_up'],
        to: 'failed',
        label: 'علّم فاشل',
        description: 'التوصيل فشل — المخزون باقي فالمستودع.',
        destructive: true,
    },
];

export default function DispatchShowPage() {
    const { reference } = useParams();
    const { dispatches, transitionDispatch } = useData();
    const dispatch = dispatches.find((d) => d.reference === reference);

    if (!dispatch) {
        return (
            <div className="py-16 text-center">
                <h1 className="text-2xl font-semibold">ما لقيتش التوصيلة</h1>
                <Button asChild className="mt-4">
                    <Link to="/staff/dispatches">رجوع للتوصيلات</Link>
                </Button>
            </div>
        );
    }

    const style = statusStyle[dispatch.status];
    const nextActions = TRANSITIONS.filter((t) =>
        t.from.includes(dispatch.status),
    );
    const isTerminal =
        dispatch.status === 'delivered' || dispatch.status === 'failed';

    const perform = (to: DispatchStatus) => {
        transitionDispatch(dispatch.reference, to);
        toast.success(`التوصيلة ${dispatch.reference} ولات ${to}`);
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <Link
                    to="/staff/dispatches"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                    التوصيلات
                </Link>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-semibold tracking-tight">
                        {dispatch.reference}
                    </h1>
                    {dispatch.simulated && <SimulatedBadge />}
                    <StatusBadge className={cn(style.className)}>
                        {style.label}
                    </StatusBadge>
                </div>
                <p className="mt-1 text-muted-foreground">
                    {dispatch.channel.toUpperCase()} · {dispatch.provider} ·{' '}
                    {dispatch.zone}
                </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>المخطط</CardTitle>
                        <CardDescription>
                            المحطّات والكميات المصرّح بها. فقط البيانات الشخصية
                            الضرورية كتظهر هنا.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table aria-label="المحطّات">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>المحطّة</TableHead>
                                        <TableHead>الطلب</TableHead>
                                        <TableHead>القناة</TableHead>
                                        <TableHead>الزون</TableHead>
                                        <TableHead>kg</TableHead>
                                        <TableHead>الاتصال</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {Array.from(
                                        { length: dispatch.orderCount },
                                        (_, i) => i + 1,
                                    ).map((stop) => (
                                        <TableRow key={stop}>
                                            <TableCell>{stop}</TableCell>
                                            <TableCell className="font-mono text-muted-foreground">
                                                مرجع مقنّع · طلب {stop}
                                            </TableCell>
                                            <TableCell className="uppercase">
                                                {dispatch.channel}
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {dispatch.zone}
                                            </TableCell>
                                            <TableCell>
                                                {Math.round(
                                                    dispatch.kilograms /
                                                        dispatch.orderCount,
                                                )}{' '}
                                                kg
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                <span className="inline-flex items-center gap-1">
                                                    <Phone aria-hidden="true" className="size-3" />
                                                    مقنّع في الديمو
                                                </span>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>التفاصيل</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <dl className="grid gap-3 text-sm">
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">التاريخ</dt>
                                <dd>{dispatch.serviceDate}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">الطلبات</dt>
                                <dd>{dispatch.orderCount}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">الكمية</dt>
                                <dd>{dispatch.kilograms} kg</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">الثمن</dt>
                                <dd className="font-medium">
                                    {dispatch.cost.formatted}
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">
                                    مرجع المزوّد
                                </dt>
                                <dd className="font-mono">
                                    {dispatch.providerReference ?? '—'}
                                </dd>
                            </div>
                        </dl>

                        {dispatch.simulated && (
                            <p className="mt-4 rounded-md border border-warning/40 bg-warning/5 p-3 text-sm text-warning-foreground">
                                {simulatedProviderNotice}
                            </p>
                        )}

                        {dispatch.status === 'failed' && (
                            <p className="mt-4 rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
                                التوصيل فشل. المخزون باقي فالمستودع وغادي يعاد
                                تنسيقه.
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>إجراءات الحالة</CardTitle>
                    <CardDescription>
                        {dispatch.simulated
                            ? 'محاكاة الاستلام، التوصيل، أو الفشل — كل وحدة عندها تأكيد خاص بها.'
                            : 'نتائج تسليم المهمة بين الفريق مع التأكيد.'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {isTerminal ? (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Badge variant="secondary">حالة نهائية</Badge>
                            المتابعة اليدوية كتسجّل كحدث جديد.
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {nextActions.map((action) => (
                                <Dialog key={action.to}>
                                    <DialogTrigger asChild>
                                        <Button
                                            variant={
                                                action.destructive
                                                    ? 'destructive'
                                                    : 'outline'
                                            }
                                        >
                                            {action.destructive ? (
                                                <XCircle aria-hidden="true" />
                                            ) : (
                                                <CheckCircle2 aria-hidden="true" />
                                            )}
                                            {action.label}
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>
                                                {dispatch.simulated &&
                                                action.to !== 'submitted'
                                                    ? `محاكاة ${action.label.toLowerCase()}؟`
                                                    : `${action.label}؟`}
                                            </DialogTitle>
                                            <DialogDescription>
                                                {action.description} هادا
                                                كيسجّل حدث للتراكم فقط وما يمكنش
                                                التراجع عليه من هاد
                                                الواجهة.
                                            </DialogDescription>
                                        </DialogHeader>
                                        <DialogFooter>
                                            <Button
                                                variant={
                                                    action.destructive
                                                        ? 'destructive'
                                                        : 'default'
                                                }
                                                onClick={() =>
                                                    perform(action.to)
                                                }
                                            >
                                                أكد
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>المسار</CardTitle>
                    <CardDescription>
                        الزون كيتحدد وقت المخطط وما يمكنش يتغير
                        هنا.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap items-center gap-3 text-sm">
                        <Badge variant="outline">
                            <MapPin aria-hidden="true" className="size-3" />
                            {dispatch.zone}
                        </Badge>
                        <Badge variant="outline">
                            <Truck aria-hidden="true" className="size-3" />
                            {dispatch.provider}
                        </Badge>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
