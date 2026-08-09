import { Link, useParams } from 'react-router-dom';
import * as React from 'react';
import { ArrowRight, BookOpen, Store, UserRound } from 'lucide-react';
import { toast } from 'sonner';

import { DemoBadge, StatusBadge } from '@/components/status-badge';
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
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import InputError from '@/components/input-error';
import { FadeIn } from '@/components/motion';
import { useData, type ConfirmationResult, type ReviewResult } from '@/data/store';
import { demoNotice } from '@/data/mock-data';
import type { Channel, PublicOffer } from '@/data/types';
import { formatCasablancaDateTime } from '@/lib/utils';

function MoneyRow({
    label,
    value,
    bold = false,
}: {
    label: React.ReactNode;
    value: React.ReactNode;
    bold?: boolean;
}) {
    return (
        <div
            className={`flex items-baseline justify-between gap-4 ${
                bold ? 'border-t pt-3 font-medium' : ''
            }`}
        >
            <dt>{label}</dt>
            <dd>{value}</dd>
        </div>
    );
}

export default function OfferShowPage() {
    const { publicId } = useParams();
    const { getOffer, getSlice, offer: defaultOffer, remainingByOffer } = useData();
    const offer = getOffer(publicId ?? '') ?? defaultOffer;
    const slice = getSlice(offer.publicId);

    if (offer.publicId !== publicId || slice === undefined) {
        return (
            <div className="mx-auto w-full max-w-3xl px-4 py-16 text-center">
                <h1 className="text-2xl font-semibold">العرض ما تلقاش</h1>
                <p className="mt-2 text-muted-foreground">
                    هاد العرض ما بقاش متوفر.
                </p>
                <Button asChild className="mt-6">
                    <Link to="/">رجوع للرئيسية</Link>
                </Button>
            </div>
        );
    }

    const currentComparison = slice.currentComparison;
    const wholesaleComparison = slice.wholesaleComparison;
    const comparisonHistory = slice.comparisonHistory;

    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <FadeIn>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            الجسر · عرض منتج شفاف
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                            {offer.crop}
                        </h1>
                        <p className="mt-1 text-muted-foreground">
                            {offer.origin}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <DemoBadge />
                        <StatusBadge>متوفر دابا</StatusBadge>
                    </div>
                </div>
            </FadeIn>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_420px]">
                <div className="flex flex-col gap-6">
                    <Card aria-labelledby="price-heading">
                        <CardHeader>
                            <div className="flex flex-wrap items-center gap-2">
                                <CardTitle id="price-heading">
                                    كيفاش تبنى هاد الثمن
                                </CardTitle>
                                <Badge variant="outline">لكل كغ · درهم</Badge>
                            </div>
                            <CardDescription>
                                الثمن كيتحسب على السيرفر وكيختلف حسب القناة:
                                B2B (توصيل مجمّع بالزون) أرخص من B2C (توصيل
                                فردي للدار). كل درهم بين باب المزرعة والثمن
                                النهائي مسامّى.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="rounded-lg border p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-medium">B2B · عمل</p>
                                        <Badge variant="outline">توصيل مجمّع</Badge>
                                    </div>
                                    <dl className="mt-3 grid gap-3 text-sm">
                                        <MoneyRow label="ثمن الفلاح" value={offer.pricing.b2b.farmerPayment.formatted} />
                                        {offer.pricing.b2b.costs.map((cost) => (
                                            <MoneyRow key={cost.code} label={cost.name} value={cost.amount.formatted} />
                                        ))}
                                        <MoneyRow label="هامش المنصة" value={offer.pricing.b2b.platformMargin.formatted} />
                                        <MoneyRow label="الثمن النهائي" value={offer.pricing.b2b.finalPrice.formatted} bold />
                                    </dl>
                                    <p className="mt-3 text-xs text-muted-foreground">
                                        نسبة الفلاح: {offer.pricing.b2b.farmerSharePercentage}
                                    </p>
                                </div>
                                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="font-medium">B2C · فرد</p>
                                        <Badge variant="outline">توصيل للدار</Badge>
                                    </div>
                                    <dl className="mt-3 grid gap-3 text-sm">
                                        <MoneyRow label="ثمن الفلاح" value={offer.pricing.b2c.farmerPayment.formatted} />
                                        {offer.pricing.b2c.costs.map((cost) => (
                                            <MoneyRow key={cost.code} label={cost.name} value={cost.amount.formatted} />
                                        ))}
                                        <MoneyRow label="هامش المنصة" value={offer.pricing.b2c.platformMargin.formatted} />
                                        <MoneyRow label="الثمن النهائي" value={offer.pricing.b2c.finalPrice.formatted} bold />
                                    </dl>
                                    <p className="mt-3 text-xs text-muted-foreground">
                                        نسبة الفلاح: {offer.pricing.b2c.farmerSharePercentage}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4 rounded-md bg-secondary/60 p-3 text-xs text-muted-foreground">
                                ليش الاختلاف؟ فـ B2B التوصيل كيتجمّع على بزاف
                                ديال الطلبات فمخطط واحد بالزون، فتولة حصّة
                                التوصيل صغيرة. فـ B2C التوصيل للدار فردي وعليه
                                الثمن أكبر. الصيغة: ثمن الفلاح + الجمع + التخزين +
                                التوصيل + هامش المنصة = الثمن النهائي.
                            </p>
                        </CardContent>
                    </Card>

                    <Card aria-labelledby="comparison-heading">
                        <CardHeader>
                            <div className="flex flex-wrap items-center gap-2">
                                <CardTitle id="comparison-heading">
                                    بالمقارنة مع السوق
                                </CardTitle>
                                <DemoBadge />
                            </div>
                            <CardDescription>
                                {demoNotice}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-lg border p-4">
                                    <p className="text-sm text-muted-foreground">
                                        B2C · فرد (توصيل للدار)
                                    </p>
                                    <p className="mt-1 text-3xl font-semibold">
                                        {currentComparison.platformPrice.formatted}
                                    </p>
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        مقابل الثمن المرجعي {currentComparison.benchmarkPrice.formatted}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {currentComparison.marketName}
                                    </p>
                                    <p className="mt-2 text-sm font-medium text-primary">
                                        توفير {currentComparison.saving.formatted} ({currentComparison.savingPercentage})
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        نسبة الفلاح {currentComparison.farmerSharePercentage}
                                    </p>
                                </div>
                                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                                    <p className="text-sm text-muted-foreground">
                                        B2B · عمل (توصيل مجمّع)
                                    </p>
                                    <p className="mt-1 text-3xl font-semibold">
                                        {wholesaleComparison.platformPrice.formatted}
                                    </p>
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        مقابل الثمن المرجعي {wholesaleComparison.benchmarkPrice.formatted}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {wholesaleComparison.marketName}
                                    </p>
                                    <p className="mt-2 text-sm font-medium text-primary">
                                        توفير {wholesaleComparison.saving.formatted} ({wholesaleComparison.savingPercentage})
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        نسبة الفلاح {wholesaleComparison.farmerSharePercentage}
                                    </p>
                                </div>
                            </div>
                            <p className="mt-4 text-xs text-muted-foreground">
                                التوفير لكل كيلوغرام هو الثمن المرجعي ناقص ثمن
                                المنصة، معبّر عنه بالمقارنة مع الثمن المرجعي. كل
                                قناة كتتقارن مع سوقها: البيع بالجملة للعمل
                                والتجزئة للأفراد.
                            </p>
                        </CardContent>
                    </Card>

                    <Card aria-labelledby="availability-heading">
                        <CardHeader>
                            <CardTitle id="availability-heading">
                                التوفر
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <dl className="grid gap-3 text-sm sm:grid-cols-2">
                                <MoneyRow label="الكمية المتوفرة" value={`${offer.availableQuantityKg} كغ`} />
                                <MoneyRow label="منشور" value={formatCasablancaDateTime(offer.publishedAt)} />
                                <MoneyRow
                                    label="نافذة الطلب"
                                    value={`حتى ${formatCasablancaDateTime(offer.availabilityEndsAt)}`}
                                />
                            </dl>
                        </CardContent>
                    </Card>

                    {comparisonHistory.length > 0 && (
                        <Card aria-labelledby="history-heading">
                            <CardHeader>
                                <CardTitle id="history-heading">
                                    المقارنات السابقة
                                </CardTitle>
                                <CardDescription>
                                    الملاحظات المستبدلة مخزّنة كمرجع. السجلات
                                    التاريخية عمرها ما كيظهرو كأنهم الحاليين.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="grid gap-4">
                                {comparisonHistory.map((comparison) => (
                                    <div
                                        key={comparison.observedAt}
                                        className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-sm first:border-t-0 first:pt-0"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <p className="font-medium">
                                                    {comparison.marketName}
                                                </p>
                                                <StatusBadge>مستبدلة</StatusBadge>
                                                <DemoBadge />
                                            </div>
                                            <p className="text-muted-foreground">
                                                {comparison.benchmarkPrice.formatted} ·{' '}
                                                {formatCasablancaDateTime(comparison.observedAt)}
                                            </p>
                                        </div>
                                        <div className="text-end">
                                            <p className="font-medium">
                                                توفير {comparison.saving.formatted}
                                            </p>
                                            <p className="text-muted-foreground">
                                                {comparison.savingPercentage}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </div>

                <aside className="lg:sticky lg:top-20 lg:self-start">
                    <OrderCheckoutCard
                        offer={offer}
                        remainingQuantityKg={remainingByOffer[offer.publicId] ?? 0}
                    />
                </aside>
            </div>
        </div>
    );
}

function OrderCheckoutCard({
    offer,
    remainingQuantityKg,
}: {
    offer: PublicOffer;
    remainingQuantityKg: number;
}) {
    const { reviewOrder, confirmOrder } = useData();
    const [channel, setChannel] = React.useState<Channel>('b2c');
    const [quantity, setQuantity] = React.useState('5');
    const [slotPublicId, setSlotPublicId] = React.useState(
        offer.deliverySlots[0]?.publicId ?? '',
    );
    const [zone, setZone] = React.useState(
        offer.deliveryZones[0]?.code ?? '',
    );
    const [customerName, setCustomerName] = React.useState('');
    const [phone, setPhone] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [businessName, setBusinessName] = React.useState('');
    const [address, setAddress] = React.useState('');
    const [note, setNote] = React.useState('');
    const [review, setReview] = React.useState<ReviewResult | null>(null);
    const [confirmation, setConfirmation] = React.useState<ConfirmationResult | null>(null);
    const [processing, setProcessing] = React.useState(false);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    const definingInputsChanged = () => {
        setReview(null);
        setErrors({});
    };

    const setChannelSafe = (next: Channel) => {
        setChannel(next);
        definingInputsChanged();
    };

    const submitReview = () => {
        setProcessing(true);
        setErrors({});
        window.setTimeout(() => {
            try {
                const result = reviewOrder({
                    offerPublicId: offer.publicId,
                    channel,
                    quantityKg: Number(quantity),
                    deliverySlotPublicId: slotPublicId,
                    deliveryZone: zone,
                });
                setReview(result);
            } catch (error) {
                setErrors({
                    general:
                        error instanceof Error
                            ? error.message
                            : 'ما قدرناش نراجعو الطلب.',
                });
            } finally {
                setProcessing(false);
            }
        }, 400);
    };

    const submitConfirmation = () => {
        setProcessing(true);
        setErrors({});
        if (review === null) {
            setErrors({ general: 'راجع الطلب قبل ما تأكدو.' });
            setProcessing(false);
            return;
        }
        window.setTimeout(() => {
            try {
                const result = confirmOrder(review, {
                    customerName,
                    phone,
                    email: email || null,
                    businessName: channel === 'b2b' ? businessName || null : null,
                    deliveryAddress: channel === 'b2c' ? address || null : null,
                    deliveryNote: channel === 'b2c' ? note || null : null,
                });
                setConfirmation(result);
                toast.success(`الطلب ${result.reference} تأكد`);
            } catch (error) {
                setErrors({
                    general:
                        error instanceof Error
                            ? error.message
                            : 'ما قدرناش نؤكدو الطلب.',
                });
            } finally {
                setProcessing(false);
            }
        }, 500);
    };

    if (confirmation !== null) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>الطلب تأكد</CardTitle>
                    <CardDescription>
                        حافظ على المرجع ديالك — ما تقدرش تلقى هاد الطلب من بعد.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <dl className="grid gap-3 text-sm">
                        <div className="flex items-baseline justify-between gap-4">
                            <dt>المرجع</dt>
                            <dd className="font-mono">{confirmation.reference}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt>القناة</dt>
                            <dd>
                                {confirmation.channel === 'b2b' ? 'عمل' : 'فرد'}
                            </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt>المنتج</dt>
                            <dd>
                                {confirmation.crop} · {confirmation.quantityKg} كغ
                            </dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt>ثمن الوحدة</dt>
                            <dd>{confirmation.unitPrice.formatted}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4 border-t pt-3 font-medium">
                            <dt>المجموع</dt>
                            <dd>{confirmation.total.formatted}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt>اللقاء</dt>
                            <dd>{confirmation.maskedPhone}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt>التأكيد</dt>
                            <dd>
                                {formatCasablancaDateTime(confirmation.confirmedAt)}
                            </dd>
                        </div>
                    </dl>
                    <p className="mt-4 rounded-md bg-secondary/60 p-3 text-xs text-muted-foreground">
                        طلبك مؤهّل للدورة الجاية ديال التجميع. ما كاينش رابط
                        تعقّب فهاد التجريب.
                    </p>
                    <Button asChild className="mt-4 w-full" variant="outline">
                        <Link to="/transparency">
                            شوف لوحة الشفافية
                            <ArrowRight
                                aria-hidden="true"
                                className="rtl:-scale-x-100"
                            />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>ضع طلبك</CardTitle>
                <CardDescription>
                    المراجعة كتوري الثمن المحسوب على السيرفر بالضبط قبل ما
                    تؤكد. ما خاصش حساب.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                    <div className="grid gap-2">
                        <Label id="channel-label">كطلب بسمة</Label>
                        <ToggleGroup
                            type="single"
                            value={channel}
                            onValueChange={(value) => {
                                if (value === 'b2b' || value === 'b2c') {
                                    setChannelSafe(value);
                                }
                            }}
                            className="w-full"
                            aria-labelledby="channel-label"
                            disabled={processing}
                        >
                            <ToggleGroupItem
                                value="b2c"
                                variant="outline"
                                className="flex-1 gap-2"
                            >
                                <UserRound aria-hidden="true" className="size-4" />
                                فرد
                            </ToggleGroupItem>
                            <ToggleGroupItem
                                value="b2b"
                                variant="outline"
                                className="flex-1 gap-2"
                            >
                                <Store aria-hidden="true" className="size-4" />
                                عمل
                            </ToggleGroupItem>
                        </ToggleGroup>
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="order-quantity">الكمية (كغ)</Label>
                        <Input
                            id="order-quantity"
                            type="text"
                            inputMode="decimal"
                            value={quantity}
                            onChange={(event) => {
                                setQuantity(event.target.value);
                                definingInputsChanged();
                            }}
                            disabled={processing}
                            aria-invalid={errors.quantity !== undefined}
                        />
                        <p className="text-xs text-muted-foreground">
                            {remainingQuantityKg} كغ باقيين على هاد العرض
                        </p>
                        <InputError message={errors.quantity} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="order-slot">شريحة التوصيل</Label>
                        <Select
                            value={slotPublicId}
                            onValueChange={(value) => {
                                setSlotPublicId(value);
                                definingInputsChanged();
                            }}
                            disabled={processing}
                        >
                            <SelectTrigger id="order-slot" className="w-full">
                                <SelectValue placeholder="اختار شريحة" />
                            </SelectTrigger>
                            <SelectContent>
                                {offer.deliverySlots.map((slot) => (
                                    <SelectItem key={slot.publicId} value={slot.publicId}>
                                        {slot.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.slot} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="order-zone">زون التوصيل</Label>
                        <Select
                            value={zone}
                            onValueChange={setZone}
                            disabled={processing}
                        >
                            <SelectTrigger id="order-zone" className="w-full">
                                <SelectValue placeholder="اختار زون" />
                            </SelectTrigger>
                            <SelectContent>
                                {offer.deliveryZones.map((z) => (
                                    <SelectItem key={z.code} value={z.code}>
                                        {z.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <InputError message={errors.zone} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="order-name">سميتك</Label>
                        <Input
                            id="order-name"
                            value={customerName}
                            onChange={(event) => setCustomerName(event.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.name} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="order-phone">الهاتف</Label>
                        <Input
                            id="order-phone"
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.phone} />
                    </div>

                    <div className="grid gap-2">
                        <Label htmlFor="order-email">الإيميل (اختياري)</Label>
                        <Input
                            id="order-email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            disabled={processing}
                        />
                        <InputError message={errors.email} />
                    </div>

                    {channel === 'b2b' ? (
                        <div className="grid gap-2">
                            <Label htmlFor="order-business">سمية العمل</Label>
                            <Input
                                id="order-business"
                                value={businessName}
                                onChange={(event) => setBusinessName(event.target.value)}
                                disabled={processing}
                            />
                            <InputError message={errors.business} />
                        </div>
                    ) : (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="order-address">
                                    عنوان التوصيل (اختياري)
                                </Label>
                                <Input
                                    id="order-address"
                                    value={address}
                                    onChange={(event) => setAddress(event.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.address} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="order-note">
                                    ملاحظة التوصيل (اختياري)
                                </Label>
                                <Input
                                    id="order-note"
                                    value={note}
                                    onChange={(event) => setNote(event.target.value)}
                                    disabled={processing}
                                />
                                <InputError message={errors.note} />
                            </div>
                        </>
                    )}

                    {errors.general && (
                        <p className="text-sm text-destructive">{errors.general}</p>
                    )}

                    <Button
                        type="button"
                        variant="outline"
                        onClick={submitReview}
                        disabled={processing}
                    >
                        {processing ? 'كنراجعو…' : 'راجع الطلب'}
                    </Button>

                    {review !== null && (
                        <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
                            <p className="flex items-center gap-2 font-medium">
                                <BookOpen aria-hidden="true" className="size-4" />
                                مراجعتك
                            </p>
                            <dl className="mt-3 grid gap-2">
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">المنتج</dt>
                                    <dd>
                                        {review.crop} · {review.quantityKg} كغ
                                    </dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4">
                                    <dt className="text-muted-foreground">ثمن الوحدة</dt>
                                    <dd>{review.unitPrice.formatted}</dd>
                                </div>
                                <div className="flex items-baseline justify-between gap-4 border-t pt-2 font-medium">
                                    <dt>المجموع</dt>
                                    <dd>{review.total.formatted}</dd>
                                </div>
                            </dl>
                            <p className="mt-2 text-xs text-muted-foreground">
                                تبديل القناة، الكمية، ولا الشريحة كيمسح هاد
                                المراجعة.
                            </p>
                        </div>
                    )}

                    <Button
                        type="button"
                        onClick={submitConfirmation}
                        disabled={processing || review === null}
                    >
                        {processing ? 'كنأكدو…' : 'أكد الطلب'}
                    </Button>

                    <p className="flex items-start gap-2 text-xs text-muted-foreground">
                        <DemoBadge />
                        <span>
                            الأثمنة كيستعملو عرض التجريب المبذور. التوصيل
                            للأفراد ممثّل بمزوّد محاكى فهاد التجريب.
                        </span>
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
