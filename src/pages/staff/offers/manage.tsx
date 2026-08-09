import { Link, useParams } from 'react-router-dom';
import * as React from 'react';
import { Plus, Save, Send } from 'lucide-react';
import { toast } from 'sonner';

import InputError from '@/components/input-error';
import { DemoBadge } from '@/components/status-badge';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { formatMAD } from '@/lib/utils';

const STANDARD_COSTS = [
    { code: 'collection', name: 'الجمع من المزرعة' },
    { code: 'quality_control', name: 'مراقبة الجودة' },
    { code: 'hub_handling', name: 'المناولة والتخزين' },
    { code: 'delivery_allocation', name: 'حصّة التوصيل' },
];

export default function OffersManagePage() {
    const { offerId } = useParams();
    const isEdit = offerId === 'tmt-draft-2026-08-12' || (offerId !== undefined && offerId !== 'new');

    const [crop, setCrop] = React.useState('ماطيشة');
    const [origin, setOrigin] = React.useState('بركان، المغرب');
    const [quantity, setQuantity] = React.useState('150');
    const [farmerPayment, setFarmerPayment] = React.useState('2.80');
    const [costs, setCosts] = React.useState<Record<string, string>>({
        collection: '0.40',
        quality_control: '0.10',
        hub_handling: '0.30',
        delivery_allocation: '0.90',
    });
    const [customCosts, setCustomCosts] = React.useState<
        { name: string; amount: string }[]
    >([]);
    const [margin, setMargin] = React.useState('1.00');
    const [b2bDelivery, setB2bDelivery] = React.useState('0.30');
    const [b2bMargin, setB2bMargin] = React.useState('0.75');
    const [benchmarkMarket, setBenchmarkMarket] = React.useState(
        'سوق الجملة كاريه لوسط، الدار البيضاء',
    );
    const [benchmarkPrice, setBenchmarkPrice] = React.useState('8.00');
    const [observedAt, setObservedAt] = React.useState('2026-08-09T06:15');
    const [isDemo] = React.useState(true);
    const [saved, setSaved] = React.useState(false);
    const [publishOpen, setPublishOpen] = React.useState(false);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    const nonDeliveryCosts =
        (Number(costs.collection) || 0) +
        (Number(costs.quality_control) || 0) +
        (Number(costs.hub_handling) || 0) +
        customCosts.reduce((sum, c) => sum + (Number(c.amount) || 0), 0);
    const finalPrice =
        Number(farmerPayment) + nonDeliveryCosts +
        (Number(costs.delivery_allocation) || 0) + Number(margin);
    const b2bFinalPrice =
        Number(farmerPayment) + nonDeliveryCosts +
        (Number(b2bDelivery) || 0) + Number(b2bMargin);
    const farmerShare =
        Number(farmerPayment) > 0 && finalPrice > 0
            ? (Number(farmerPayment) / finalPrice) * 100
            : 0;
    const b2bFarmerShare =
        Number(farmerPayment) > 0 && b2bFinalPrice > 0
            ? (Number(farmerPayment) / b2bFinalPrice) * 100
            : 0;
    const saving = Number(benchmarkPrice) - finalPrice;

    const saveDraft = () => {
        const nextErrors: Record<string, string> = {};
        if (!crop.trim()) nextErrors.crop = 'المنتج إجباري.';
        if (!farmerPayment || Number(farmerPayment) <= 0) {
            nextErrors.farmerPayment = 'ثمن الفلاح خاصو يكون أكبر من صفر.';
        }
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            toast.error('تحقق من الحقول المعلمة');
            return;
        }
        setSaved(true);
        toast.success('تم حفظ المسودة');
    };

    const publish = () => {
        const canPublish =
            saved &&
            Object.values(costs).every((v) => Number(v) >= 0) &&
            Number(benchmarkPrice) > 0 &&
            Boolean(benchmarkMarket.trim()) &&
            Boolean(observedAt);
        if (!canPublish) {
            toast.error('كمّل الحقول الإجبارية أولاً');
            return;
        }
        setPublishOpen(false);
        toast.success('العرض منشور مع لقطة ثمن ثابتة');
    };

    const publishable = saved && Number(benchmarkPrice) > 0;

    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-sm text-muted-foreground">
                        {isEdit ? 'كنعدّل المسودة' : 'عرض جديد'}
                    </p>
                    <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                        {isEdit ? 'فضاء العرض' : 'أنشئ عرض'}
                    </h1>
                    <p className="mt-1 text-muted-foreground">
                        الثمن النهائي دايماً كيحسبو السيرفر من المدخلات المحفوظة
                        — عمرو ما فالمتصفح.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={saveDraft}>
                        <Save aria-hidden="true" />
                        حفظ المسودة
                    </Button>
                    <Dialog open={publishOpen} onOpenChange={setPublishOpen}>
                        <DialogTrigger asChild>
                            <Button disabled={!publishable}>
                                <Send aria-hidden="true" />
                                انشر
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>تنشر هاد العرض؟</DialogTitle>
                                <DialogDescription>
                                    النشر كيخلّي لقطة الثمن والمقارنة المرجعية
                                    ثابتين. التصحيحات من بعد كيحتاجو عرض بديل.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-2 text-sm">
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">المنتج</dt>
                                    <dd>{crop} · {origin}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">الثمن النهائي</dt>
                                    <dd className="font-medium">{formatMAD(finalPrice, 'kg')}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">الثمن النهائي (B2B)</dt>
                                    <dd className="font-medium">{formatMAD(b2bFinalPrice, 'kg')}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">الثمن المرجعي</dt>
                                    <dd>{formatMAD(Number(benchmarkPrice), 'kg')} · {benchmarkMarket}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">التوفير</dt>
                                    <dd className="font-medium text-primary">
                                        {saving >= 0 ? formatMAD(saving, 'kg') : 'الفرق فوق المرجع'}
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">نسبة الفلاح</dt>
                                    <dd>{farmerShare.toFixed(2)}%</dd>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setPublishOpen(false)}>
                                    إلغاء
                                </Button>
                                <Button onClick={publish}>أكد النشر</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            {isDemo && (
                <div className="flex items-center gap-2 rounded-lg border border-warning/40 bg-warning/5 p-3 text-sm text-warning-foreground">
                    <DemoBadge />
                    المرجع التجريبي المسجل تحت للتوضيح فقط، ما هوش ملاحظة
                    سوقية حقيقية.
                </div>
            )}

            <Card>
                <CardHeader>
                    <CardTitle>المنتج والتوفر</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="crop">المنتج</Label>
                        <Input id="crop" value={crop} onChange={(e) => setCrop(e.target.value)} />
                        <InputError message={errors.crop} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="origin">المنشأ (آمن للخصوصية)</Label>
                        <Input id="origin" value={origin} onChange={(e) => setOrigin(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="quantity">الكمية المتوفرة (كغ)</Label>
                        <Input id="quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="farmer">ثمن الفلاح (درهم/كغ)</Label>
                        <Input id="farmer" value={farmerPayment} onChange={(e) => setFarmerPayment(e.target.value)} />
                        <InputError message={errors.farmerPayment} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>شرائح التوصيل</CardTitle>
                    <CardDescription>
                        من 1 حتى 14 شريحة جاية فإطار نافذة التوفر.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                    {[
                        { id: 's1', label: 'الاثنين 10 غشت · الصباح (08:00–12:00)' },
                        { id: 's2', label: 'الاثنين 10 غشت · العشية (14:00–18:00)' },
                    ].map((slot) => (
                        <div key={slot.id} className="flex items-center justify-between rounded-lg border p-3 text-sm">
                            <span>{slot.label}</span>
                            <Badge variant="secondary">مبرمجة</Badge>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>مكونات الثمن</CardTitle>
                    <CardDescription>
                        كل التكاليف المعيارية كتظهر حتى إلا كانت صفر.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    {STANDARD_COSTS.map((cost) => (
                        <div key={cost.code} className="grid gap-2">
                            <Label htmlFor={cost.code}>{cost.name} (درهم/كغ)</Label>
                            <Input
                                id={cost.code}
                                value={costs[cost.code]}
                                onChange={(e) =>
                                    setCosts((prev) => ({ ...prev, [cost.code]: e.target.value }))
                                }
                            />
                        </div>
                    ))}
                    {customCosts.map((custom, index) => (
                        <div key={index} className="grid gap-2">
                            <Label htmlFor={`custom-name-${index}`}>سمية التكلفة الخاصة</Label>
                            <div className="flex gap-2">
                                <Input
                                    id={`custom-name-${index}`}
                                    placeholder="مثلاً: التغليف"
                                    value={custom.name}
                                    onChange={(e) =>
                                        setCustomCosts((prev) =>
                                            prev.map((c, i) =>
                                                i === index ? { ...c, name: e.target.value } : c,
                                            ),
                                        )
                                    }
                                />
                                <Input
                                    placeholder="درهم/كغ"
                                    value={custom.amount}
                                    onChange={(e) =>
                                        setCustomCosts((prev) =>
                                            prev.map((c, i) =>
                                                i === index ? { ...c, amount: e.target.value } : c,
                                            ),
                                        )
                                    }
                                />
                            </div>
                        </div>
                    ))}
                    <Button
                        variant="outline"
                        className="sm:col-span-2"
                        onClick={() => setCustomCosts((prev) => [...prev, { name: '', amount: '' }])}
                    >
                        <Plus aria-hidden="true" />
                        زيد تكلفة خاصة
                    </Button>
                    <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="margin">هامش المنصة (درهم/كغ)</Label>
                        <Input id="margin" value={margin} onChange={(e) => setMargin(e.target.value)} />
                    </div>
                    <Separator className="sm:col-span-2" />
                    <div className="grid gap-2">
                        <Label htmlFor="b2b-delivery">التوصيل المجمّع B2B (درهم/كغ)</Label>
                        <Input id="b2b-delivery" value={b2bDelivery} onChange={(e) => setB2bDelivery(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="b2b-margin">هامش المنصة B2B (درهم/كغ)</Label>
                        <Input id="b2b-margin" value={b2bMargin} onChange={(e) => setB2bMargin(e.target.value)} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>الثمن المرجعي</CardTitle>
                    <CardDescription>
                        سجّل السوق، المصدر، وقت الملاحظة، وحالة التجريب قبل
                        النشر.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="market">السوق</Label>
                        <Input id="market" value={benchmarkMarket} onChange={(e) => setBenchmarkMarket(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="bp">الثمن المرجعي (درهم/كغ)</Label>
                        <Input id="bp" value={benchmarkPrice} onChange={(e) => setBenchmarkPrice(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="observed">وقت الملاحظة</Label>
                        <Input id="observed" type="datetime-local" value={observedAt} onChange={(e) => setObservedAt(e.target.value)} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="demo">حالة البيانات</Label>
                        <div className="flex items-center gap-2 rounded-lg border p-3 text-sm">
                            <DemoBadge />
                            {isDemo ? 'بيانات تجريبية للتوضيح' : 'مسجلة كملاحظة'}
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>مراجعة النشر</CardTitle>
                    <CardDescription>
                        المدخلات المحفوظة بالضبط والمخرجات المشتقة اللي كتولي
                        ثابتة عند النشر.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">ثمن الفلاح</dt>
                            <dd>{formatMAD(Number(farmerPayment) || 0, 'kg')}</dd>
                        </div>
                        {STANDARD_COSTS.map((cost) => (
                            <div key={cost.code} className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">{cost.name}</dt>
                                <dd>{formatMAD(Number(costs[cost.code]) || 0, 'kg')}</dd>
                            </div>
                        ))}
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">هامش المنصة</dt>
                            <dd>{formatMAD(Number(margin) || 0, 'kg')}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">التوصيل المجمّع B2B</dt>
                            <dd>{formatMAD(Number(b2bDelivery) || 0, 'kg')}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">هامش المنصة B2B</dt>
                            <dd>{formatMAD(Number(b2bMargin) || 0, 'kg')}</dd>
                        </div>
                        <Separator className="sm:col-span-2" />
                        <div className="flex items-baseline justify-between gap-4 font-medium">
                            <dt>الثمن النهائي للمنصة</dt>
                            <dd>{formatMAD(finalPrice || 0, 'kg')}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4 font-medium">
                            <dt>الثمن النهائي للمنصة (B2B)</dt>
                            <dd>{formatMAD(b2bFinalPrice || 0, 'kg')}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4 font-medium">
                            <dt>الثمن المرجعي</dt>
                            <dd>{formatMAD(Number(benchmarkPrice) || 0, 'kg')}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">التوفير مقابل المرجع</dt>
                            <dd className={saving >= 0 ? 'text-primary' : 'text-destructive'}>
                                {saving >= 0
                                    ? `${formatMAD(saving, 'kg')} (${((saving / (Number(benchmarkPrice) || 1)) * 100).toFixed(2)}%)`
                                    : 'الفرق فوق المرجع'}
                            </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">نسبة الفلاح</dt>
                            <dd>{farmerShare.toFixed(2)}%</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">نسبة الفلاح (B2B)</dt>
                            <dd>{b2bFarmerShare.toFixed(2)}%</dd>
                        </div>
                    </dl>
                </CardContent>
            </Card>

            <p className="text-sm text-muted-foreground">
                العروض المنشورة للقراءة فقط. التصحيحات كيصنعو عرض بديل؛ تحديثات
                المرجع كيصنعو مقارنة منشورة على حداها.{' '}
                <Link to="/staff/offers" className="font-medium text-primary underline underline-offset-4">
                    رجوع للعروض
                </Link>
            </p>
        </div>
    );
}
