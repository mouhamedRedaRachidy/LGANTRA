import { Link } from 'react-router-dom';
import { ArrowRight, Eye, RefreshCw, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';

import { FadeIn } from '@/components/motion';
import { StaleBadge, StatusBadge, ValidBadge } from '@/components/status-badge';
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
import { ledgerEntries } from '@/data/mock-data';
import { useData } from '@/data/store';
import { staleNotice } from '@/lib/darija';
import { formatCasablancaDateTime } from '@/lib/utils';

export default function TransparencyIndexPage() {
    const { integrity, runVerification } = useData();

    return (
        <div className="flex flex-col gap-6">
            <FadeIn>
                <div>
                    <p className="text-sm text-muted-foreground">
                        التدقيق · عمليات الشفافية
                    </p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                        التحقق من دفتر الأستاذ
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        تحقق من التاريخ التراكمي اللي ورا الأرقام العمومية وطابق
                        الادعاءات مع الأحداث الأصلية.
                    </p>
                </div>
            </FadeIn>

            <Card>
                <CardHeader>
                    <div className="flex flex-wrap items-center gap-2">
                        <CardTitle>حالة السلسلة الحالية</CardTitle>
                        {integrity.status === 'valid' ? (
                            <ValidBadge />
                        ) : (
                            <StatusBadge>{integrity.status}</StatusBadge>
                        )}
                        {integrity.isStale && <StaleBadge />}
                    </div>
                    <CardDescription>
                        {integrity.lastVerifiedAt
                            ? `آخر تحقق مكتمل ${formatCasablancaDateTime(integrity.lastVerifiedAt)}`
                            : 'مازال ما تشغلش أي تحقق يدوي'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">النقطة</dt>
                            <dd className="font-mono">
                                {integrity.checkedEndpoint}
                            </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">القيدات</dt>
                            <dd>{integrity.entryCount}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">النطاق</dt>
                            <dd>
                                العروض · الطلبات · الدمج · المستودع · التوصيل
                            </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">التصنيف</dt>
                            <dd>
                                {integrity.isStale
                                    ? staleNotice
                                    : 'حالية'}
                            </dd>
                        </div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-2">
                        <Button
                            onClick={() => {
                                runVerification();
                                toast.success('التحقق تسلّس — السلسلة حية');
                            }}
                        >
                            <RefreshCw aria-hidden="true" />
                            شغّل التحقق من جديد
                        </Button>
                        <Button asChild variant="outline">
                            <Link to="/staff/transparency/indicators">
                                <ShieldCheck aria-hidden="true" />
                                تدبير مؤشرات التأثير
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>قيدات دفتر الأستاذ</CardTitle>
                    <CardDescription>
                        للتراكم فقط. ما كاين لا تحرير ولا حذف — التصحيحات كيجيو
                        كأحداث جداد.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table aria-label="قيدات دفتر الأستاذ">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>الحدث</TableHead>
                                    <TableHead>المرجع</TableHead>
                                    <TableHead>وقع</TableHead>
                                    <TableHead>السلسلة</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ledgerEntries.map((entry) => (
                                    <TableRow key={entry.id}>
                                        <TableCell className="text-muted-foreground">
                                            {entry.id}
                                        </TableCell>
                                        <TableCell className="font-mono text-xs">
                                            {entry.eventType}
                                        </TableCell>
                                        <TableCell className="font-mono">
                                            {entry.safeReference}
                                        </TableCell>
                                        <TableCell>
                                            {entry.occurredAt}
                                        </TableCell>
                                        <TableCell className="font-mono text-xs text-muted-foreground">
                                            {entry.entryHash.slice(0, 10)}…
                                            ← {entry.previousHash.slice(0, 10)}…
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
                    <CardTitle>المطابقة</CardTitle>
                    <CardDescription>
                        تبّع الأرقام العمومية المالية والدمج إلى مراجع مصدرية آمنة
                        للخصوصية.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 text-sm">
                    <div className="flex items-baseline justify-between gap-4 rounded-lg border p-3">
                        <dt className="font-medium">
                            دفع الفلاح: 2.80 درهم/كغ
                        </dt>
                        <dd className="text-muted-foreground">
                            <Link to="/offer/tmt-2026-08-10" className="hover:underline">
                                العرض العمومي → قيد 2
                            </Link>
                        </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 rounded-lg border p-3">
                        <dt className="font-medium">100 كغ مجمّعة</dt>
                        <dd className="text-muted-foreground">
                            قيد 4 · consolidation.completed
                        </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 rounded-lg border p-3">
                        <dt className="font-medium">4 كغ مرفوضة + 1 كغ ضائعة</dt>
                        <dd className="text-muted-foreground">
                            قيد 5 · hub.received / hub.loss
                        </dd>
                    </div>
                    <Button variant="outline" asChild className="w-fit">
                        <Link to="/transparency">
                            <Eye aria-hidden="true" />
                            شوف الداشبورد العمومي
                            <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
