import { Link } from 'react-router-dom';
import { ArrowLeft, BarChart3, FileText, Plus, Scale } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { impactIndicators } from '@/data/mock-data';
import { estimateNotice } from '@/lib/darija';

const CLASSIFICATION = {
    Measured: 'bg-success/10 text-success-foreground border-success/40',
    Estimate: 'bg-warning/10 text-warning-foreground border-warning/40',
};

export default function IndicatorsIndexPage() {
    return (
        <div className="flex flex-col gap-6">
            <div>
                <Link
                    to="/staff/transparency"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                    التحقق من دفتر الأستاذ
                </Link>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                    مؤشرات التأثير
                </h1>
                <p className="mt-1 text-muted-foreground">
                    انشر فقط المؤشرات المبرّرة. مقاس كيطلب مدخلات ملاحظة وبرهان
                    مسجّل؛ كل ما عدا هادا هو تقدير.
                </p>
            </div>

            <FadeIn>
                <Card>
                    <CardHeader>
                        <CardTitle>المؤشرات المنشورة</CardTitle>
                        <CardDescription>
                            كل مؤشر كيبيّن القيمة، الوحدة، الفترة، المنهجية،
                            البرهان، والتصنيف.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {impactIndicators.map((indicator) => (
                            <div
                                key={indicator.name}
                                className="rounded-lg border p-4"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="flex items-center gap-2 font-medium">
                                            <BarChart3
                                                aria-hidden="true"
                                                className="size-4 text-primary"
                                            />
                                            {indicator.name}
                                        </p>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {indicator.reportingPeriod}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <p className="text-2xl font-semibold">
                                            {indicator.value}
                                            <span className="ms-1 text-sm font-normal text-muted-foreground">
                                                {indicator.unit}
                                            </span>
                                        </p>
                                        <StatusBadge
                                            className={
                                                CLASSIFICATION[
                                                    indicator.classification
                                                ]
                                            }
                                        >
                                            {indicator.classification}
                                        </StatusBadge>
                                    </div>
                                </div>
                                <div className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>المنهجية</dt>
                                        <dd className="text-end">{indicator.method}</dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>البرهان</dt>
                                        <dd className="text-end">
                                            {indicator.evidenceReference}
                                        </dd>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </FadeIn>

            <Card>
                <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Plus aria-hidden="true" className="size-4" />
                            صياغة مؤشر جديد
                        </CardTitle>
                        <CardDescription>
                            معاينة النشر كتوري بالضبط كيفاش القيمة والتأهيل كيظهرو
                            للعموم.
                        </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="name">الاسم</Label>
                        <Input id="name" placeholder="مثلاً: صافي دفع الفلاح للكيلو" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="value">القيمة</Label>
                        <Input id="value" inputMode="decimal" placeholder="2.80" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="unit">الوحدة</Label>
                        <Input id="unit" placeholder="MAD/kg" />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="period">الفترة</Label>
                        <Input id="period" defaultValue="2026-08-10" />
                    </div>
                    <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="method">المنهجية</Label>
                        <Input
                            id="method"
                            placeholder="كيفاش تحسب هادا؟ مطلوب للنشر."
                        />
                    </div>
                    <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="evidence">المصدر / مرجع البرهان</Label>
                        <Input
                            id="evidence"
                            placeholder="مرجع للمدخل الملاحَظ أو حدث القيد"
                        />
                    </div>

                    <div className="rounded-lg border border-warning/40 bg-warning/5 p-4 text-sm text-warning-foreground sm:col-span-2">
                        <p className="flex items-center gap-2 font-medium">
                            <Scale aria-hidden="true" className="size-4" />
                            التصنيف الافتراضي
                        </p>
                        <p className="mt-1">
                            المؤشرات الجداد كتنشر كتقدير حتى يثبت البرهان بلي
                            مقاس. المؤشرات الغير مدعومة ما تخرجش أبداً من هاد
                            الفضاء.
                        </p>
                    </div>

                    <Dialog>
                        <DialogTrigger asChild>
                            <Button className="w-fit sm:col-span-2">
                                <FileText aria-hidden="true" />
                                معاينة النشر
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>معاينة النشر</DialogTitle>
                                <DialogDescription>
                                    بالتحديد كيفاش غادي يظهر على الداشبورد العمومي.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="rounded-lg border p-4">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <p className="font-medium">مؤشر جديد</p>
                                    <p className="text-2xl font-semibold">
                                        <span className="text-muted-foreground">—</span>
                                    </p>
                                </div>
                                <StatusBadge className="mt-3 bg-warning/10 text-warning-foreground border-warning/40">
                                    {estimateNotice}
                                </StatusBadge>
                            </div>
                            <DialogFooter>
                                <Button
                                    onClick={() =>
                                        toast.success('المؤشر تدار — غادي ينشر كتقدير')
                                    }
                                >
                                    نشر
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </div>
    );
}
