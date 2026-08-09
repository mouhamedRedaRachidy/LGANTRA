import { Link, useParams } from 'react-router-dom';
import * as React from 'react';
import { ArrowLeft, Ban } from 'lucide-react';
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
import { useData } from '@/data/store';
import { orderDetail } from '@/data/mock-data';
import type { OrderStatus } from '@/data/types';
import { formatCasablancaDateTime, maskPhone } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusStyle: Record<OrderStatus, { label: string; className: string }> = {
    confirmed: { label: 'مؤكد', className: 'bg-secondary/60 text-foreground border-border' },
    grouped: { label: 'مجموع', className: 'bg-primary/10 text-primary border-primary/40' },
    allocated: { label: 'مخصص', className: 'bg-primary/10 text-primary border-primary/40' },
    dispatched: { label: 'مُرسل', className: 'bg-warning/10 text-warning-foreground border-warning/40' },
    delivered: { label: 'مُسلّم', className: 'bg-success/10 text-success-foreground border-success/40' },
    cancelled: { label: 'ملغي', className: 'bg-destructive/10 text-destructive border-destructive/40' },
};

export default function OrderShowPage() {
    const { reference } = useParams();
    const { orders } = useData();
    const [cancelOpen, setCancelOpen] = React.useState(false);
    const summary = orders.find((o) => o.reference === reference);
    const detail = reference === orderDetail.reference ? orderDetail : null;

    if (!summary) {
        return (
            <div className="py-16 text-center">
                <h1 className="text-2xl font-semibold">ما تلقاش هذا الطلب</h1>
                <Button asChild className="mt-4">
                    <Link to="/staff/orders">رجوع للطلبات</Link>
                </Button>
            </div>
        );
    }

    const showPrivate = detail !== null;
    const snapshot = detail?.priceSnapshot ?? null;
    const style = statusStyle[summary.status];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <Link
                        to="/staff/orders"
                        className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                    >
                        <ArrowLeft aria-hidden="true" className="rtl:-scale-x-100 size-4" />
                        الطلبات
                    </Link>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                        {summary.reference}
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        {summary.crop} · {summary.quantityKg} كغ ·{' '}
                        {summary.channel.toUpperCase()} · {summary.zone}
                    </p>
                </div>
                <StatusBadge className={cn(style.className)}>{style.label}</StatusBadge>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>لقطة الثمن الثابتة</CardTitle>
                        <CardDescription>
                            متسجلة وقت التأكيد — التغييرات اللاحقة فالعرض ما تقدرش
                            تبدّل المجموع ديال هاد الطلب.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {snapshot ? (
                            <dl className="grid gap-3 text-sm">
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt>دفع الفلاح</dt>
                                    <dd>{snapshot.farmerPayment.formatted}</dd>
                                </div>
                                {snapshot.costs.map((cost) => (
                                    <div key={cost.code} className="flex items-baseline justify-between gap-4">
                                        <dt>{cost.name}</dt>
                                        <dd>{cost.amount.formatted}</dd>
                                    </div>
                                ))}
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt>هامش المنصة</dt>
                                    <dd>{snapshot.platformMargin.formatted}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-t pt-3 font-medium">
                                    <dt>ثمن الوحدة</dt>
                                    <dd>{summary.unitPrice.formatted}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 font-medium">
                                    <dt>المجموع ({summary.quantityKg} كغ)</dt>
                                    <dd>{summary.total.formatted}</dd>
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    تم التسجيل {formatCasablancaDateTime(snapshot.capturedAt)}
                                </p>
                            </dl>
                        ) : (
                            <dl className="grid gap-3 text-sm">
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt>ثمن الوحدة</dt>
                                    <dd>{summary.unitPrice.formatted}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-t pt-3 font-medium">
                                    <dt>المجموع ({summary.quantityKg} كغ)</dt>
                                    <dd>{summary.total.formatted}</dd>
                                </div>
                            </dl>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>نطاق التوصيل</CardTitle>
                        <CardDescription>
                            المنطقة، الفترة، وتاريخ الخدمة.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <dl className="grid gap-3 text-sm">
                            <div className="flex items-baseline justify-between gap-4">
                                <dt>منطقة التوصيل</dt>
                                <dd>{summary.zone}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt>تاريخ الخدمة</dt>
                                <dd>{summary.serviceDate}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt>مؤهل للدورة الجاية</dt>
                                <dd>{summary.nextCycleEligible ? 'نعم' : 'لا'}</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt>مؤكد</dt>
                                <dd>{formatCasablancaDateTime(summary.confirmedAt)}</dd>
                            </div>
                        </dl>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>الاتصال المصرح به</CardTitle>
                        <CardDescription>
                            {showPrivate
                                ? 'باين غير للمصرح لهم من طاقم العمليات فصفحة التفاصيل هادي.'
                                : 'متوفر غير فصفحة التفاصيل المصرح بها.'}
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {showPrivate ? (
                            <dl className="grid gap-3 text-sm">
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt>{detail?.businessName ? 'الاسم المهني' : 'اسم الزبون'}</dt>
                                    <dd>{detail?.businessName ?? detail?.customerName}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt>الهاتف</dt>
                                    <dd>{maskPhone(detail?.phone ?? '')}</dd>
                                </div>
                                {detail?.email && (
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>البريد الإلكتروني</dt>
                                        <dd>{detail.email}</dd>
                                    </div>
                                )}
                                {detail?.deliveryAddress && (
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>العنوان</dt>
                                        <dd>{detail.deliveryAddress}</dd>
                                    </div>
                                )}
                            </dl>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                معلومات التواصل الخاصة ما كتتسجلش فصفحات اللائحة
                                وما كتخرجش أبدا من صفحات التفاصيل المصرح بها.
                            </p>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>سجل تحولات الحالة</CardTitle>
                        <CardDescription>
                            المتدخلون معموّمين إما على الضيف أو طاقم العمليات.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {(detail?.transitionHistory ?? [
                            { status: summary.status, actor: 'Guest' as const, at: summary.confirmedAt },
                        ]).map((transition, index) => (
                            <div key={index} className="flex items-center justify-between gap-4 border-t py-3 text-sm first:border-t-0 first:pt-0">
                                <span>
                                    <StatusBadge className={cn(statusStyle[transition.status].className)}>
                                        {statusStyle[transition.status].label}
                                    </StatusBadge>
                                </span>
                                <span className="text-muted-foreground">{transition.actor}</span>
                                <span className="text-muted-foreground">
                                    {formatCasablancaDateTime(transition.at)}
                                </span>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {detail?.canCancel && summary.status === 'confirmed' && (
                <Card>
                    <CardHeader>
                        <CardTitle>إجراءات الطلب</CardTitle>
                        <CardDescription>
                            إلغاء طلب مؤكد يتطلب تأكيد جديد وما كيتحدثش
                            بشكل مباشر.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Dialog open={cancelOpen} onOpenChange={setCancelOpen}>
                            <DialogTrigger asChild>
                                <Button variant="destructive">
                                    <Ban aria-hidden="true" />
                                    إلغاء الطلب
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>نلغي هاد الطلب؟</DialogTitle>
                                    <DialogDescription>
                                        {summary.reference} · {summary.crop} ·{' '}
                                        {summary.total.formatted}. هاد الشي ما يمكنش
                                        ترجاعو من هاد الواجهة.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button variant="outline" onClick={() => setCancelOpen(false)}>
                                        خلي الطلب
                                    </Button>
                                    <Button
                                        variant="destructive"
                                        onClick={() => {
                                            setCancelOpen(false);
                                            toast.success(`تم إلغاء الطلب ${summary.reference}`);
                                        }}
                                    >
                                        أكد الإلغاء
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
