import { Link } from 'react-router-dom';
import { ArrowRight, Download, MapPin, Plus } from 'lucide-react';
import { toast } from 'sonner';

import { FadeIn } from '@/components/motion';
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
import { statusStyle } from '@/lib/dispatch';
import { cn } from '@/lib/utils';

export default function DispatchesIndexPage() {
    const { dispatches } = useData();

    const totals = dispatches.reduce(
        (acc, d) => {
            acc.kilograms += d.kilograms;
            acc.orders += d.orderCount;
            if (d.status === 'delivered') acc.delivered += 1;
            if (d.status === 'failed') acc.failed += 1;
            return acc;
        },
        { kilograms: 0, orders: 0, delivered: 0, failed: 0 },
    );

    const summaryCards = [
        { label: 'المجموع ديال التوصيلات', value: dispatches.length.toString() },
        { label: 'الطلبات المغطاة', value: totals.orders.toString() },
        { label: 'الكيلوغرامات', value: `${totals.kilograms} kg` },
        { label: 'توصّل', value: totals.delivered.toString() },
        { label: 'فاشل', value: totals.failed.toString() },
    ];

    return (
        <div className="flex flex-col gap-6">
            <FadeIn>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            العمليات · التوصيل
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            التوصيلات
                        </h1>
                        <p className="mt-1 text-muted-foreground">
                            مخططات B2B حسب الزونات وتوصيلات B2C محاكاة.
                        </p>
                    </div>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus aria-hidden="true" />
                                توليد التوصيلات
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>توليد التوصيلات؟</DialogTitle>
                                <DialogDescription>
                                    كيخلّق مخطط لكل زون B2B وتوصيلة محاكاة لكل
                                    طلب B2C على تاريخ الخدمة الجاي.
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                                <Button
                                    onClick={() =>
                                        toast.success('تولّدو التوصيلات — توصيلات B2C محاكاة')
                                    }
                                >
                                    توليد
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </FadeIn>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {summaryCards.map((card) => (
                    <Card key={card.label}>
                        <CardHeader>
                            <CardDescription>{card.label}</CardDescription>
                            <CardTitle className="text-2xl">
                                {card.value}
                            </CardTitle>
                        </CardHeader>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>ليستة التوصيلات</CardTitle>
                    <CardDescription>
                        مراجع آمنة. التتبع ديال المزوّد محاكى لـ B2C.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table aria-label="التوصيلات">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>المرجع</TableHead>
                                    <TableHead>القناة</TableHead>
                                    <TableHead>المزوّد</TableHead>
                                    <TableHead>الحالة</TableHead>
                                    <TableHead>الزون</TableHead>
                                    <TableHead>التاريخ</TableHead>
                                    <TableHead>الطلبات</TableHead>
                                    <TableHead>kg</TableHead>
                                    <TableHead>الثمن</TableHead>
                                    <TableHead className="text-end">التفاصيل</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dispatches.map((dispatch) => {
                                    const style = statusStyle[dispatch.status];
                                    return (
                                        <TableRow key={dispatch.reference}>
                                            <TableCell className="font-mono font-medium">
                                                {dispatch.reference}
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant="outline">
                                                    {dispatch.channel.toUpperCase()}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                {dispatch.provider}
                                                {dispatch.simulated && (
                                                    <SimulatedBadge className="ms-2" />
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge className={cn(style.className)}>
                                                    {style.label}
                                                </StatusBadge>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {dispatch.zone}
                                            </TableCell>
                                            <TableCell>
                                                {dispatch.serviceDate}
                                            </TableCell>
                                            <TableCell>
                                                {dispatch.orderCount}
                                            </TableCell>
                                            <TableCell>
                                                {dispatch.kilograms} kg
                                            </TableCell>
                                            <TableCell>
                                                {dispatch.cost.formatted}
                                            </TableCell>
                                            <TableCell className="text-end">
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link to={`/staff/dispatches/${dispatch.reference}`}>
                                                        شوف
                                                        <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
                                                    </Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>لمحة على التنفيذ</CardTitle>
                    <CardDescription>
                        فقط المحطّات المصرّح بها — البيانات الشخصية الحساسة ما تخرجش
                        أبداً من تفاصيل الطلب.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 rounded-lg border p-3 text-sm">
                            <MapPin aria-hidden="true" className="size-4 text-primary" />
                            3 مجموعات ديال التوصيل · 2 زونات
                        </div>
                        <Button variant="outline" size="sm">
                            <Download aria-hidden="true" />
                            تصدير المخطط (CSV)
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
