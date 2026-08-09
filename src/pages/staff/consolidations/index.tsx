import { Link } from 'react-router-dom';
import * as React from 'react';
import { ArrowRight, Play, RotateCcw, Zap } from 'lucide-react';
import { toast } from 'sonner';

import { FadeIn } from '@/components/motion';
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useData } from '@/data/store';
import { consolidations } from '@/data/mock-data';
import type { ConsolidationStatus, ConsolidationTrigger } from '@/data/types';
import { formatCasablancaDateTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusStyle: Record<ConsolidationStatus, { label: string; className: string }> = {
    open: { label: 'مفتوح', className: 'bg-secondary/60 text-foreground border-border' },
    processing: { label: 'في المعالجة', className: 'bg-warning/10 text-warning-foreground border-warning/40' },
    awaiting_decision: { label: 'بانتظار القرار', className: 'bg-warning/10 text-warning-foreground border-warning/40' },
    completed: { label: 'مكتمل', className: 'bg-success/10 text-success-foreground border-success/40' },
    failed: { label: 'فاشل', className: 'bg-destructive/10 text-destructive border-destructive/40' },
    empty: { label: 'فاضي', className: 'bg-secondary/60 text-muted-foreground border-border' },
};

export default function ConsolidationsIndexPage() {
    const { runConsolidation, consolidation } = useData();
    const [status, setStatus] = React.useState<'all' | ConsolidationStatus>('all');
    const [trigger, setTrigger] = React.useState<'all' | ConsolidationTrigger>('all');
    const [manualOpen, setManualOpen] = React.useState(false);
    const [cutoffOpen, setCutoffOpen] = React.useState(false);
    const [newCutoff, setNewCutoff] = React.useState('2026-08-12T00:00');

    const rows = [...consolidations];
    if (consolidation) {
        const index = rows.findIndex((c) => c.id === consolidation.id);
        if (index >= 0) rows[index] = consolidation;
        else rows.unshift(consolidation);
    }

    const filtered = rows.filter(
        (c) =>
            (status === 'all' || c.status === status) &&
            (trigger === 'all' || c.trigger === trigger),
    );

    const runManual = () => {
        setManualOpen(false);
        runConsolidation();
        toast.success('اكتمل تشغيل التجميع — الطلبات مجمعة حسب المنطقة');
    };

    return (
        <div className="flex flex-col gap-6">
            <FadeIn>
                <div>
                    <p className="text-sm text-muted-foreground">
                        العمليات · التجميع
                    </p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                        التجميعات
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        تشغيلات يومية للقطع كتحول الطلبات المؤكدة
                        لمتطلبات التوريد ومجموعات التوصيل.
                    </p>
                </div>
            </FadeIn>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Zap aria-hidden="true" className="size-4 text-primary" />
                            <CardTitle>تشغيل يدوي</CardTitle>
                        </div>
                        <CardDescription>
                            شغّل التجميع دابا لثاني تاريخ خدمة. التشغيل
                            المبكر كيسد الطلبات ديال ذاك التاريخ.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <dl className="grid gap-2 text-sm">
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">تاريخ الخدمة</dt>
                                <dd>2026-08-10</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">الطلبات المؤكدة المؤهلة</dt>
                                <dd className="font-medium">
                                    {consolidation === null ? 'بانتظار المراجعة' : `${consolidation.includedOrders} طلبات · ${consolidation.includedKg} كغ`}
                                </dd>
                            </div>
                        </dl>
                        <Dialog open={manualOpen} onOpenChange={setManualOpen}>
                            <DialogTrigger asChild>
                                <Button className="mt-4">
                                    <Play aria-hidden="true" />
                                    شغّل التجميع دابا
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>نشغل التجميع دابا؟</DialogTitle>
                                    <DialogDescription>
                                        هادشي كيسد الطلبات ديال تاريخ الخدمة
                                        2026-08-10 وكيجمّع جميع الطلبات
                                        المؤكدة. التشغيل مرتين ما كيخلقش
                                        مجموعات مكررة.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setManualOpen(false)}>
                                        إلغاء
                                    </Button>
                                    <Button onClick={runManual}>شغّل دابا</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Zap aria-hidden="true" className="size-4 text-primary" />
                            <CardTitle>التحكم فالقطع</CardTitle>
                        </div>
                        <CardDescription>
                            خاصة بمدير العمليات فقط. التغييرات كتطبق على
                            تواريخ الخدمة الجاية.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <dl className="grid gap-2 text-sm">
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">القطع الحالي</dt>
                                <dd>00:00 Africa/Casablanca</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">تاريخ السريان</dt>
                                <dd>فوري</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">التشغيل المبرمج الجاي</dt>
                                <dd>2026-08-11 00:00</dd>
                            </div>
                        </dl>
                        <Dialog open={cutoffOpen} onOpenChange={setCutoffOpen}>
                            <DialogTrigger asChild>
                                <Button variant="outline" className="mt-4">
                                    حدّث القطع
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>تحديث وقت القطع</DialogTitle>
                                    <DialogDescription>
                                        بالتوقيت ديال Africa/Casablanca. كيطبق
                                        على دورات التجميع الجاية.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-2">
                                    <Label htmlFor="cutoff">القطع الجديد</Label>
                                    <Input
                                        id="cutoff"
                                        type="datetime-local"
                                        value={newCutoff}
                                        onChange={(e) => setNewCutoff(e.target.value)}
                                    />
                                </div>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setCutoffOpen(false)}>
                                        إلغاء
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            setCutoffOpen(false);
                                            toast.success('تم تحديث القطع');
                                        }}
                                    >
                                        حفظ القطع
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>دورات التجميع</CardTitle>
                    <CardDescription>25 صف فالصفحة.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 flex flex-wrap gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="filter-cstatus">الحالة</Label>
                            <Select value={status} onValueChange={(v) => setStatus(v as 'all' | ConsolidationStatus)}>
                                <SelectTrigger id="filter-cstatus" className="w-44">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">جميع الحالات</SelectItem>
                                    {Object.entries(statusStyle).map(([key, value]) => (
                                        <SelectItem key={key} value={key}>
                                            {value.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="filter-ctrigger">المحرك</Label>
                            <Select value={trigger} onValueChange={(v) => setTrigger(v as 'all' | ConsolidationTrigger)}>
                                <SelectTrigger id="filter-ctrigger" className="w-44">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">جميع المحركات</SelectItem>
                                    <SelectItem value="scheduled">مبرمج</SelectItem>
                                    <SelectItem value="manual">يدوي</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                                setStatus('all');
                                setTrigger('all');
                            }}
                        >
                            <RotateCcw aria-hidden="true" />
                            تصفير
                        </Button>
                    </div>

                    <div className="overflow-x-auto">
                        <Table aria-label="دورات التجميع">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>تاريخ الخدمة</TableHead>
                                    <TableHead>الحالة</TableHead>
                                    <TableHead>المحرك</TableHead>
                                    <TableHead>القطع</TableHead>
                                    <TableHead>المصدر</TableHead>
                                    <TableHead>المشمول</TableHead>
                                    <TableHead>المجموعات</TableHead>
                                    <TableHead>المطابقة</TableHead>
                                    <TableHead className="text-end">التفاصيل</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filtered.map((cycle) => {
                                    const style = statusStyle[cycle.status];
                                    return (
                                        <TableRow key={cycle.id}>
                                            <TableCell className="font-medium">
                                                {cycle.serviceDate}
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge className={cn(style.className)}>
                                                    {style.label}
                                                </StatusBadge>
                                            </TableCell>
                                            <TableCell className="capitalize">
                                                {cycle.trigger}
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {formatCasablancaDateTime(cycle.cutoff)}
                                            </TableCell>
                                            <TableCell>
                                                {cycle.sourceOrders} · {cycle.sourceKg} كغ
                                            </TableCell>
                                            <TableCell>
                                                {cycle.includedOrders} · {cycle.includedKg} كغ
                                            </TableCell>
                                            <TableCell>
                                                {cycle.groupCount > 0 ? `${cycle.groupCount} مجموعات · ${cycle.requirementCount} متطلب` : '—'}
                                            </TableCell>
                                            <TableCell className="capitalize text-muted-foreground">
                                                {cycle.reconciliationStatus}
                                            </TableCell>
                                            <TableCell className="text-end">
                                                <Button variant="ghost" size="sm" asChild>
                                                    <Link to={`/staff/consolidations/${cycle.id}`}>
                                                        حلّ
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
        </div>
    );
}
