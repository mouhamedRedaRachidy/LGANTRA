import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpen,
    CircleCheck,
    CircleDot,
    FlaskConical,
    Info,
} from 'lucide-react';

import {
    AnimatedCounter,
    FadeIn,
    StaggerGroup,
    StaggerItem,
} from '@/components/motion';
import {
    DemoBadge,
    StatusBadge,
    StaleBadge,
    ValidBadge,
} from '@/components/status-badge';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { useData } from '@/data/store';
import { impactIndicators, staleNotice } from '@/data/mock-data';
import { formatCasablancaDateTime } from '@/lib/utils';
import {
    demoNotice,
    verificationStatusLabels,
} from '@/lib/darija';

function SectionHeading({
    id,
    title,
    description,
}: {
    id: string;
    title: string;
    description: string;
}) {
    return (
        <FadeIn>
            <h2 id={id} className="text-2xl font-semibold tracking-tight">
                {title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </FadeIn>
    );
}

export default function TransparencyDashboardPage() {
    const {
        orders,
        consolidation,
        hub,
        integrity,
        offer,
        currentComparison,
        wholesaleComparison,
    } = useData();
    const groupedOrders = consolidation?.includedOrders ?? 0;
    const consolidatedKg = consolidation?.includedKg ?? 0;
    const deliveryGroups = consolidation?.deliveryGroups.length ?? 0;
    const rejectedAndDamagedKg = hub.rejectedKg + hub.damagedKg;
    const serviceDate =
        offer.deliverySlots[0]?.serviceDate ?? offer.publicId.split('-').slice(1).join('-');

    const statusConfig: Record<string, { label: string; className: string }> = {
        valid: { label: verificationStatusLabels.valid, className: '' },
        invalid: { label: verificationStatusLabels.invalid, className: '' },
        incomplete: { label: verificationStatusLabels.incomplete, className: '' },
        stale: { label: verificationStatusLabels.stale, className: '' },
        not_yet_verified: {
            label: verificationStatusLabels.not_yet_verified,
            className: '',
        },
    };

    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
            <FadeIn>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            الشفافية العمومية والتأثير
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                            البرهان التجاري والعملياتي الكامل
                        </h1>
                        <p className="mt-2 max-w-2xl text-muted-foreground">
                            كل رقم فهاد الصفحة ممكن يتناسخ من معطيات ظاهرة.
                            ما كاين حتى شي حاجة مزينة باش تورّي شي رسم
                            بياني كيخفي القيم الحقيقية.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <DemoBadge />
                        <StatusBadge>
                            سيناريو · {offer.crop} · {serviceDate}
                        </StatusBadge>
                    </div>
                </div>
            </FadeIn>

            <div className="mt-10 flex flex-col gap-10">
                <section aria-labelledby="price-story-heading">
                    <SectionHeading
                        id="price-story-heading"
                        title="قصة الثمن"
                        description={`كيفاش ثمن الفلاح ${offer.pricing.b2c.farmerPayment.formatted} كيولي هو الثمن النهائي، بثمن مختلف لكل قناة: B2B (توصيل مجمّع) أرخص من B2C (توصيل فردي للدار)، وكل قناة كتتقارن مع سوقها.`}
                    />
                    <StaggerGroup className="mt-6 grid gap-4 lg:grid-cols-2">
                        <StaggerItem>
                            <Card>
                                <CardHeader>
                                    <CardTitle>من باب المزرعة حتى الثمن النهائي</CardTitle>
                                    <CardDescription>لكل كيلوغرام بالدرهم</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="rounded-lg border p-4">
                                            <p className="font-medium">B2B · عمل</p>
                                            <dl className="mt-3 grid gap-3 text-sm">
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <dt>ثمن الفلاح</dt>
                                                    <dd>{offer.pricing.b2b.farmerPayment.formatted}</dd>
                                                </div>
                                                {offer.pricing.b2b.costs.map((cost) => (
                                                    <div key={cost.code} className="flex items-baseline justify-between gap-4">
                                                        <dt>{cost.name}</dt>
                                                        <dd>{cost.amount.formatted}</dd>
                                                    </div>
                                                ))}
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <dt>هامش المنصة</dt>
                                                    <dd>{offer.pricing.b2b.platformMargin.formatted}</dd>
                                                </div>
                                                <div className="flex items-baseline justify-between gap-4 border-t pt-3 font-medium">
                                                    <dt>الثمن النهائي</dt>
                                                    <dd>{offer.pricing.b2b.finalPrice.formatted}</dd>
                                                </div>
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <dt>نسبة الفلاح</dt>
                                                    <dd>{offer.pricing.b2b.farmerSharePercentage}</dd>
                                                </div>
                                            </dl>
                                        </div>
                                        <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
                                            <p className="font-medium">B2C · فرد</p>
                                            <dl className="mt-3 grid gap-3 text-sm">
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <dt>ثمن الفلاح</dt>
                                                    <dd>{offer.pricing.b2c.farmerPayment.formatted}</dd>
                                                </div>
                                                {offer.pricing.b2c.costs.map((cost) => (
                                                    <div key={cost.code} className="flex items-baseline justify-between gap-4">
                                                        <dt>{cost.name}</dt>
                                                        <dd>{cost.amount.formatted}</dd>
                                                    </div>
                                                ))}
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <dt>هامش المنصة</dt>
                                                    <dd>{offer.pricing.b2c.platformMargin.formatted}</dd>
                                                </div>
                                                <div className="flex items-baseline justify-between gap-4 border-t pt-3 font-medium">
                                                    <dt>الثمن النهائي</dt>
                                                    <dd>{offer.pricing.b2c.finalPrice.formatted}</dd>
                                                </div>
                                                <div className="flex items-baseline justify-between gap-4">
                                                    <dt>نسبة الفلاح</dt>
                                                    <dd>{offer.pricing.b2c.farmerSharePercentage}</dd>
                                                </div>
                                            </dl>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </StaggerItem>
                        <StaggerItem>
                            <Card>
                                <CardHeader>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <CardTitle>المقارنة المرجعية</CardTitle>
                                        <DemoBadge />
                                    </div>
                                    <CardDescription>
                                        الثمن المرجعي المراقَب مقابل ثمن المنصة، لكل قناة
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <dl className="grid gap-3 text-sm">
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>السوق (B2C · فرد)</dt>
                                            <dd>{currentComparison.marketName}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>الثمن المرجعي (B2C)</dt>
                                            <dd>{currentComparison.benchmarkPrice.formatted}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>ثمن المنصة (B2C)</dt>
                                            <dd>{currentComparison.platformPrice.formatted}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>توفير الزبون (B2C)</dt>
                                            <dd className="text-primary">{currentComparison.saving.formatted} ({currentComparison.savingPercentage})</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4 border-t pt-3">
                                            <dt>السوق (B2B · عمل)</dt>
                                            <dd>{wholesaleComparison.marketName}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>الثمن المرجعي (B2B)</dt>
                                            <dd>{wholesaleComparison.benchmarkPrice.formatted}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>ثمن المنصة (B2B)</dt>
                                            <dd>{wholesaleComparison.platformPrice.formatted}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>توفير الزبون (B2B)</dt>
                                            <dd className="text-primary">{wholesaleComparison.saving.formatted} ({wholesaleComparison.savingPercentage})</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4 border-t pt-3">
                                            <dt>الملاحظة</dt>
                                            <dd>{formatCasablancaDateTime(currentComparison.observedAt)}</dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>حالة الثمن المرجعي</dt>
                                            <dd className="flex items-center gap-2">
                                                <FlaskConical aria-hidden="true" className="size-4 text-warning-foreground" />
                                                {demoNotice}
                                            </dd>
                                        </div>
                                        <div className="flex items-baseline justify-between gap-4">
                                            <dt>نسبة الفلاح (B2B / B2C)</dt>
                                            <dd>
                                                {wholesaleComparison.farmerSharePercentage} / {currentComparison.farmerSharePercentage}
                                            </dd>
                                        </div>
                                    </dl>
                                </CardContent>
                            </Card>
                        </StaggerItem>
                    </StaggerGroup>
                </section>

                <section aria-labelledby="consolidation-heading">
                    <SectionHeading
                        id="consolidation-heading"
                        title="قصة التجميع"
                        description="واش كيولّي فيهم الطلبات الفراد بعد آخر ساعة ديال اليوم، للمجال المعرّف."
                    />
                    <StaggerGroup className="mt-6 grid gap-4 text-center sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { label: 'طلبات مجمّعة مميزة', value: groupedOrders, suffix: '', hint: `من ${orders.length} طلبات مؤكدين` },
                            { label: 'كيلوغرامات مجمّعة', value: consolidatedKg, suffix: ' كغ', hint: 'كمية شراء وحدة' },
                            { label: 'مجموعات التوصيل', value: deliveryGroups, suffix: '', hint: 'مخططات حسب الزون' },
                            { label: 'مرفوض / تالف', value: rejectedAndDamagedKg, suffix: ' كغ', hint: `${hub.rejectedKg} مرفوض + ${hub.damagedKg} خسارة مناولة` },
                        ].map((stat) => (
                            <StaggerItem key={stat.label}>
                                <Card>
                                    <CardHeader>
                                        <CardDescription>{stat.label}</CardDescription>
                                        <CardTitle className="text-3xl text-primary">
                                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                        </CardTitle>
                                        <CardDescription>{stat.hint}</CardDescription>
                                    </CardHeader>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>
                    <FadeIn className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
                        {consolidation === null ? (
                            <StatusBadge>التجميع ما تشغّلش فهاد الجلسة</StatusBadge>
                        ) : (
                            <StatusBadge>
                                دورة {consolidation.id} · {consolidation.reconciliationStatus}
                            </StatusBadge>
                        )}
                        <Badge variant="outline">
                            المجال: {serviceDate} · {offer.crop} · جميع الزونات
                        </Badge>
                    </FadeIn>
                </section>

                <section aria-labelledby="integrity-heading">
                    <SectionHeading
                        id="integrity-heading"
                        title="حالة السلامة"
                        description="واش التاريخ المتراكم وراء هاد الأرقام كيتحقق توا."
                    />
                    <FadeIn className="mt-6">
                        <Card>
                            <CardHeader>
                                <div className="flex flex-wrap items-center gap-2">
                                    {integrity.status === 'valid' ? (
                                        <ValidBadge />
                                    ) : (
                                        <StatusBadge>
                                            {statusConfig[integrity.status]?.label ?? integrity.status}
                                        </StatusBadge>
                                    )}
                                    {integrity.isStale && <StaleBadge />}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>النقطة المتحقق منها</dt>
                                        <dd>{integrity.checkedEndpoint}</dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>قيدات دفتر الأستاذ</dt>
                                        <dd>{integrity.entryCount}</dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>آخر تحقق مكتمل</dt>
                                        <dd>
                                            {integrity.lastVerifiedAt
                                                ? formatCasablancaDateTime(integrity.lastVerifiedAt)
                                                : 'عمره'}
                                        </dd>
                                    </div>
                                    <div className="flex items-baseline justify-between gap-4">
                                        <dt>المجال</dt>
                                        <dd>عرض {offer.crop} · الطلبات · التجميع</dd>
                                    </div>
                                </dl>
                                {integrity.isStale && (
                                    <p className="mt-4 rounded-md bg-warning/10 p-3 text-sm text-warning-foreground">
                                        {staleNotice}
                                    </p>
                                )}
                            </CardContent>
                        </Card>
                    </FadeIn>
                </section>

                <section aria-labelledby="impact-heading">
                    <SectionHeading
                        id="impact-heading"
                        title="مؤشرات التأثير"
                        description="القيمة، الوحدة، الفترة، المنهجية، والمصدر لكل مؤشر مدعوم. الادعاءات غير المدعومة كيتوقف عليهم."
                    />
                    <div className="mt-6 grid gap-4">
                        {impactIndicators.map((indicator) => (
                            <FadeIn key={indicator.name}>
                                <Card>
                                    <CardHeader>
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <div>
                                                <CardTitle>{indicator.name}</CardTitle>
                                                <CardDescription>
                                                    الفترة {indicator.reportingPeriod} · تحديث{' '}
                                                    {formatCasablancaDateTime(indicator.updatedAt)}
                                                </CardDescription>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-2xl font-semibold">{indicator.value}</span>
                                                {indicator.classification === 'Measured' ? (
                                                    <StatusBadge className="bg-success/10 text-success-foreground border-success/40">
                                                        <CircleCheck aria-hidden="true" className="size-3" />
                                                        مقاس
                                                    </StatusBadge>
                                                ) : (
                                                    <StatusBadge className="bg-warning/10 text-warning-foreground border-warning/40">
                                                        <CircleDot aria-hidden="true" className="size-3" />
                                                        تقدير
                                                    </StatusBadge>
                                                )}
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <dl className="grid gap-2 text-sm">
                                            <div className="flex items-baseline justify-between gap-4">
                                                <dt className="text-muted-foreground">المنهجية</dt>
                                                <dd className="text-start sm:text-end">{indicator.method}</dd>
                                            </div>
                                            <div className="flex items-baseline justify-between gap-4">
                                                <dt className="text-muted-foreground">البرهان</dt>
                                                <dd className="text-start sm:text-end">{indicator.evidenceReference}</dd>
                                            </div>
                                        </dl>
                                    </CardContent>
                                </Card>
                            </FadeIn>
                        ))}
                    </div>
                </section>

                <section aria-labelledby="methodology-heading">
                    <SectionHeading
                        id="methodology-heading"
                        title="المنهجية"
                        description="تعريفات بلغة واضحة للأرقام اللي فهاد الصفحة."
                    />
                    <FadeIn className="mt-6">
                        <Card>
                            <CardContent className="grid gap-4 sm:grid-cols-2">
                                <div className="rounded-lg border p-4">
                                    <p className="flex items-center gap-2 font-medium">
                                        <BookOpen aria-hidden="true" className="size-4 text-primary" />
                                        نسبة الفلاح
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {`ثمن الفلاح (${offer.pricing.b2c.farmerPayment.formatted}) مقسوم على الثمن النهائي لكل قناة: ${offer.pricing.b2b.farmerSharePercentage} على B2B (${offer.pricing.b2b.finalPrice.formatted}) و ${offer.pricing.b2c.farmerSharePercentage} على B2C (${offer.pricing.b2c.finalPrice.formatted}).`}
                                    </p>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <p className="flex items-center gap-2 font-medium">
                                        <BookOpen aria-hidden="true" className="size-4 text-primary" />
                                        نسبة التوفير
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {`لكل قناة: الثمن المرجعي ناقص ثمن المنصة، معبّر عنه بالمقارنة مع المرجع. B2C: ${currentComparison.benchmarkPrice.formatted} ناقص ${currentComparison.platformPrice.formatted} = ${currentComparison.saving.formatted} (${currentComparison.savingPercentage}). B2B: ${wholesaleComparison.benchmarkPrice.formatted} ناقص ${wholesaleComparison.platformPrice.formatted} = ${wholesaleComparison.saving.formatted} (${wholesaleComparison.savingPercentage}).`}
                                    </p>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <p className="flex items-center gap-2 font-medium">
                                        <BookOpen aria-hidden="true" className="size-4 text-primary" />
                                        الكيلوغرامات المجمّعة
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        الكمية الإجمالية للطلبات المجمّعة على
                                        تاريخ الخدمة المعرّف بعد المطابقة.
                                    </p>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <p className="flex items-center gap-2 font-medium">
                                        <BookOpen aria-hidden="true" className="size-4 text-primary" />
                                        عدد مجموعات التوصيل
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        عدد المجموعات حسب الزون اللي تولدو من
                                        تشغيل التجميع.
                                    </p>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <p className="flex items-center gap-2 font-medium">
                                        <BookOpen aria-hidden="true" className="size-4 text-primary" />
                                        التحقق من السلامة
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        إعادة حساب سلسلة التاريخ الإضافية باش
                                        نتأكدو ما تزاد ولا حدث مسجّل.
                                    </p>
                                </div>
                                <div className="rounded-lg border border-warning/40 bg-warning/5 p-4">
                                    <p className="flex items-center gap-2 font-medium text-warning-foreground">
                                        <Info aria-hidden="true" className="size-4" />
                                        إشعار التجريب
                                    </p>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        {demoNotice}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </FadeIn>
                </section>
            </div>

            <FadeIn className="mt-12 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg">
                    <Link to={`/offer/${offer.publicId}`}>
                        شوف عرض اليوم
                        <ArrowRight
                            aria-hidden="true"
                            className="rtl:-scale-x-100"
                        />
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link to="/">رجوع للرئيسية</Link>
                </Button>
            </FadeIn>
        </div>
    );
}
