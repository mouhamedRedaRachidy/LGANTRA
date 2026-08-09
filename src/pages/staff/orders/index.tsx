import { Link } from 'react-router-dom';
import * as React from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { useData } from '@/data/store';
import type { Channel, OrderStatus } from '@/data/types';
import { formatCasablancaDateTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusStyle: Record<OrderStatus, { label: string; className: string }> = {
    confirmed: { label: 'مؤكد', className: 'bg-secondary/60 text-foreground border-border' },
    grouped: { label: 'مجموع', className: 'bg-primary/10 text-primary border-primary/40' },
    allocated: { label: 'مخصص', className: 'bg-primary/10 text-primary border-primary/40' },
    dispatched: { label: 'مُرسل', className: 'bg-warning/10 text-warning-foreground border-warning/40' },
    delivered: { label: 'مُسلّم', className: 'bg-success/10 text-success-foreground border-success/40' },
    cancelled: { label: 'ملغي', className: 'bg-destructive/10 text-destructive border-destructive/40' },
};

export default function OrdersIndexPage() {
    const { orders } = useData();
    const [channel, setChannel] = React.useState<'all' | Channel>('all');
    const [status, setStatus] = React.useState<'all' | OrderStatus>('all');

    const filtered = orders.filter(
        (order) =>
            (channel === 'all' || order.channel === channel) &&
            (status === 'all' || order.status === status),
    );

    return (
        <div className="flex flex-col gap-6">
            <FadeIn>
                <div>
                    <p className="text-sm text-muted-foreground">
                        العمليات · الطلبات
                    </p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                        الطلبات
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        طلبات الضيوف من القناتين بثمن محفوظ ما كيتغيرش. معلومات
                        التواصل الخاصة ما كتظهرش فهاد اللائحة.
                    </p>
                </div>
            </FadeIn>

            <Card>
                <CardHeader>
                    <CardTitle>الفلاتر</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap items-end gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="filter-channel">القناة</Label>
                        <Select value={channel} onValueChange={(v) => setChannel(v as 'all' | Channel)}>
                            <SelectTrigger id="filter-channel" className="w-48">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">جميع القنوات</SelectItem>
                                <SelectItem value="b2c">فردي (B2C)</SelectItem>
                                <SelectItem value="b2b">مهني (B2B)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="filter-status">الحالة</Label>
                        <Select value={status} onValueChange={(v) => setStatus(v as 'all' | OrderStatus)}>
                            <SelectTrigger id="filter-status" className="w-48">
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
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            setChannel('all');
                            setStatus('all');
                        }}
                    >
                        <RotateCcw aria-hidden="true" />
                        تصفير الفلاتر
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>لائحة الطلبات</CardTitle>
                    <CardDescription>
                        {filtered.length} طلب{filtered.length === 1 ? '' : 'ات'} · 25
                        فالصفحة · الأحدث أولاً
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {filtered.length === 0 ? (
                        <p className="py-8 text-center text-sm text-muted-foreground">
                            ما كاين حتى طلب مطابق لهاذ الفلاتر.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table aria-label="الطلبات">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>المرجع</TableHead>
                                        <TableHead>القناة</TableHead>
                                        <TableHead>المحصول</TableHead>
                                        <TableHead>الكمية</TableHead>
                                        <TableHead>ثمن الوحدة</TableHead>
                                        <TableHead>المجموع</TableHead>
                                        <TableHead>المنطقة</TableHead>
                                        <TableHead>تاريخ الخدمة</TableHead>
                                        <TableHead>الحالة</TableHead>
                                        <TableHead>الدورة الجاية</TableHead>
                                        <TableHead>مؤكد</TableHead>
                                        <TableHead className="text-end">التفاصيل</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filtered.map((order) => {
                                        const style = statusStyle[order.status];
                                        return (
                                            <TableRow key={order.reference}>
                                                <TableCell className="font-mono font-medium">
                                                    {order.reference}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">
                                                        {order.channel.toUpperCase()}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>{order.crop}</TableCell>
                                                <TableCell>{order.quantityKg} كغ</TableCell>
                                                <TableCell>{order.unitPrice.formatted}</TableCell>
                                                <TableCell className="font-medium">
                                                    {order.total.formatted}
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {order.zone}
                                                </TableCell>
                                                <TableCell>{order.serviceDate}</TableCell>
                                                <TableCell>
                                                    <StatusBadge className={cn(style.className)}>
                                                        {style.label}
                                                    </StatusBadge>
                                                </TableCell>
                                                <TableCell>
                                                    {order.nextCycleEligible ? (
                                                        <Badge variant="secondary">مؤهل</Badge>
                                                    ) : (
                                                        <Badge variant="outline">لا</Badge>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {formatCasablancaDateTime(order.confirmedAt)}
                                                </TableCell>
                                                <TableCell className="text-end">
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link to={`/staff/orders/${order.reference}`}>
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
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
