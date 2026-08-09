import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Clock,
    FileCheck2,
    HandCoins,
    Landmark,
    ReceiptText,
    Scale,
    Sprout,
    Store,
    Truck,
    UserRound,
    Wheat,
} from 'lucide-react';

import { PublicHero } from '@/components/layout/public-layout';
import {
    AnimatedCounter,
    BentoCard,
    FadeIn,
    Marquee,
    StaggerGroup,
    StaggerItem,
} from '@/components/motion';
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
import { useData } from '@/data/store';

const STEPS = [
    {
        icon: Sprout,
        title: 'شراء مباشر من الفلاح',
        description:
            'كنشريو مباشرة من الفلاحين بثمن متفق عليه فباب المزرعة، كيتنشر على كل عرض.',
    },
    {
        icon: Scale,
        title: 'الجودة والتحضير فالميكرو-هوب',
        description:
            'المنتج كيمر على هوب مركزي صغير للاستقبال، الفرز، مراقبة الجودة، والتحضير — غالباً فخلال أقل من 24 ساعة.',
    },
    {
        icon: Truck,
        title: 'التوصيل المنسّق',
        description:
            'طلبات الأعمال كيتجمعو حسب الزون فمخططات التوصيل. توصيل المنازل كيدير مزوّد شريك.',
    },
];

const TRUST_POINTS = [
    {
        icon: Clock,
        title: 'أثمنة مرجعية موقّتة',
        description:
            'كل مقارنة مع السوق كتسجل وقت الملاحظة والمصدر ديالها — أو كتوسم بوضوح كبيانات تجريبية.',
    },
    {
        icon: FileCheck2,
        title: 'لقطة ثمن ما كتتغيرش',
        description:
            'الثمن اللي أكّدتي عليه كيتجمد فطلبك. العروض اللاحقة ما يقدرش يعاود يكتب تاريخك.',
    },
    {
        icon: ReceiptText,
        title: 'تاريخ موثّق',
        description:
            'الأحداث المالية والعملياتية كيترجعو فتاريخ مقاوم للتلاعب، والموظفين يقدر يتأكدو منو.',
    },
];

const CHANNELS = [
    {
        icon: Store,
        title: 'للأعمال',
        name: 'B2B',
        description:
            'الخضارون، الكافيهات، المطاعم، والمحلات كيطلبوا كميات كبيرة كيتجمعو حسب الزون وكيتوصّلو مع بعض.',
        bullets: ['مخططات توصيل حسب الزون', 'ثمن مجمّع', 'الطلب قبل آخر ساعة ديال اليوم'],
    },
    {
        icon: UserRound,
        title: 'للأفراد',
        name: 'B2C',
        description:
            'المستهلكين كيطلبو كميات صغار لوصول للدار عبر مزوّد توصيل شريك.',
        bullets: ['ما خاصش حساب', 'كميات صغار مرحب بيها', 'توصيل شريك حتى لدارك'],
    },
];

export default function HomePage() {
    const { offer, currentComparison } = useData();
    const savingPercent = parseFloat(currentComparison.savingPercentage);

    return (
        <div>
            <PublicHero />

            <section aria-label="Featured offer" className="py-16 sm:py-20">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn>
                        <div className="flex flex-wrap items-center gap-3">
                            <Badge variant="outline">العرض المميّز</Badge>
                            <DemoBadge />
                        </div>
                        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                            {offer.crop} اليوم، بثمن واضح للدرهم
                        </h2>
                    </FadeIn>

                    <StaggerGroup className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <StaggerItem>
                            <Card>
                                <CardHeader>
                                    <CardDescription>ثمن المنصة</CardDescription>
                                    <CardTitle className="text-3xl">
                                        {offer.finalPrice.formatted}
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                        </StaggerItem>
                        <StaggerItem>
                            <Card>
                                <CardHeader>
                                    <CardDescription>ثمن الفلاح</CardDescription>
                                    <CardTitle className="text-3xl">
                                        {offer.farmerPayment.formatted}
                                    </CardTitle>
                                </CardHeader>
                            </Card>
                        </StaggerItem>
                        <StaggerItem>
                            <Card>
                                <CardHeader>
                                    <CardDescription>
                                        التوفير مقابل الثمن المرجعي*
                                    </CardDescription>
                                    <CardTitle className="text-3xl text-primary">
                                        {currentComparison.saving.formatted}
                                    </CardTitle>
                                    <CardDescription>
                                        {savingPercent.toFixed(2)}% أقل من الثمن
                                        المرجعي المراقَب
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </StaggerItem>
                        <StaggerItem>
                            <Card>
                                <CardHeader>
                                    <CardDescription>نسبة الفلاح</CardDescription>
                                    <CardTitle className="text-3xl">
                                        {offer.farmerSharePercentage}
                                    </CardTitle>
                                    <CardDescription>
                                        من الثمن النهائي
                                    </CardDescription>
                                </CardHeader>
                            </Card>
                        </StaggerItem>
                    </StaggerGroup>

                    <p className="mt-3 text-xs text-muted-foreground">
                        *{currentComparison.marketName}، ملاحظ ف{' '}
                        {new Intl.DateTimeFormat('ar-MA', {
                            dateStyle: 'medium',
                            timeZone: 'Africa/Casablanca',
                        }).format(new Date(currentComparison.observedAt))}. هاد
                        الثمن المرجعي هو بيانات تجريبية للهاكاثون.
                    </p>

                    <FadeIn className="mt-8 flex flex-wrap gap-3">
                        <Button asChild size="lg">
                            <Link to="/store">
                                شوف كتالوج الخضرة
                                <ArrowRight
                                    aria-hidden="true"
                                    className="rtl:-scale-x-100"
                                />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                            <Link to="/transparency">
                                شوف لوحة تأثير الشفافية
                            </Link>
                        </Button>
                    </FadeIn>
                </div>
            </section>

            <section
                aria-labelledby="model-heading"
                className="border-y bg-secondary/40 py-16 sm:py-20"
            >
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="mx-auto max-w-2xl text-center">
                        <h2
                            id="model-heading"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            عملية وحدة مسؤولة، تلات خطوات بسيطين
                        </h2>
                        <p className="mt-4 text-muted-foreground">
                            كنعوضو بزاف ديال التسليمات الغير موثّقة بسلسلة
                            وحدة واضحة ومقروصة.
                        </p>
                    </FadeIn>

                    <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
                        {STEPS.map((step, index) => (
                            <StaggerItem key={step.title}>
                                <Card className="h-full">
                                    <CardHeader>
                                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <step.icon aria-hidden="true" className="size-5" />
                                        </span>
                                        <p className="text-xs font-medium text-muted-foreground">
                                            خطوة {index + 1}
                                        </p>
                                        <CardTitle>{step.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            {step.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>
                </div>
            </section>

            <section aria-labelledby="channels-heading" className="py-16 sm:py-20">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="mx-auto max-w-2xl text-center">
                        <h2
                            id="channels-heading"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            جوج طرقات للشراء، وثمن واحد شفاف
                        </h2>
                    </FadeIn>

                    <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-2">
                        {CHANNELS.map((channel) => (
                            <StaggerItem key={channel.name}>
                                <BentoCard className="h-full p-6">
                                    <div className="flex items-center gap-3">
                                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <channel.icon aria-hidden="true" className="size-5" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-medium text-muted-foreground">
                                                {channel.name}
                                            </p>
                                            <h3 className="font-semibold">
                                                {channel.title}
                                            </h3>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-sm text-muted-foreground">
                                        {channel.description}
                                    </p>
                                    <ul className="mt-4 space-y-2 text-sm">
                                        {channel.bullets.map((bullet) => (
                                            <li
                                                key={bullet}
                                                className="flex items-start gap-2"
                                            >
                                                <Wheat aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </BentoCard>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>
                </div>
            </section>

            <section
                aria-labelledby="trust-heading"
                className="border-y bg-secondary/40 py-16 sm:py-20"
            >
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="mx-auto max-w-2xl text-center">
                        <h2
                            id="trust-heading"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            مبنيّة باش تقدر تتحقق من الحساب
                        </h2>
                        <p className="mt-4 text-muted-foreground">
                            الشفافية ماشي مجرد ادعاء فالصفحة الرئيسية — هي
                            بنية، ووسومات، وحساب مقروء.
                        </p>
                    </FadeIn>

                    <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
                        {TRUST_POINTS.map((point) => (
                            <StaggerItem key={point.title}>
                                <Card className="h-full">
                                    <CardHeader>
                                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <point.icon aria-hidden="true" className="size-5" />
                                        </span>
                                        <CardTitle>{point.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            {point.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>

                    <FadeIn className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
                        <HandCoins aria-hidden="true" className="size-4" />
                        <span>ما كاينش اتساع حي للسوق، ولا إثبات بلوكتشين، ولا ادعاءات بيئية ماشي مقاسة — وما كنكمّلوش ننكرو هادشي.</span>
                    </FadeIn>
                </div>
            </section>

            <section aria-labelledby="numbers-heading" className="py-16 sm:py-20">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="mx-auto max-w-2xl text-center">
                        <h2
                            id="numbers-heading"
                            className="text-3xl font-semibold tracking-tight sm:text-4xl"
                        >
                            سيناريو التجريب بالأرقام
                        </h2>
                        <p className="mt-4 text-muted-foreground">
                            سيناريو الماطيشة المبذور اللي كيتستعمل فتقديم
                            لهيئة التحكيم.
                        </p>
                    </FadeIn>

                    <StaggerGroup className="mt-10 grid gap-4 text-center md:grid-cols-2 lg:grid-cols-4">
                        {[
                            { label: 'ثمن الفلاح', value: 2.8, suffix: ' درهم/كغ', note: 'مباشرة للفلاح' },
                            { label: 'ثمن المنصة النهائي', value: 5.5, suffix: ' درهم/كغ', note: 'كل التكاليف + الهامش' },
                            { label: 'توفير الزبون', value: 2.5, suffix: ' درهم/كغ', note: 'مقابل ثمن مرجعي 8.00 درهم/كغ' },
                            { label: 'نسبة الفلاح', value: 50.91, suffix: '%', note: 'من الثمن النهائي' },
                        ].map((stat) => (
                            <StaggerItem key={stat.label}>
                                <Card>
                                    <CardHeader>
                                        <CardDescription>{stat.label}</CardDescription>
                                        <CardTitle className="text-3xl text-primary">
                                            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                        </CardTitle>
                                        <CardDescription>{stat.note}</CardDescription>
                                    </CardHeader>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>

                    <FadeIn className="mt-8 text-center">
                        <Button asChild variant="outline">
                            <Link to="/transparency">
                                <Landmark aria-hidden="true" />
                                حلّ على لوحة الشفافية الكاملة
                            </Link>
                        </Button>
                    </FadeIn>
                </div>
            </section>

            <section
                aria-label="Trust strip"
                className="border-t py-8"
            >
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        أثمنة مرجعية موقّتة · لقطات ثمن ثابتة ·
                        تاريخ مقاوم للتلاعب
                    </p>
                    <div className="mt-6">
                        <Marquee>
                            {[
                                'أثمنة مرجعية موقّتة',
                                'لقطات ثمن ثابتة',
                                'تاريخ مقاوم للتلاعب',
                                'تكاليف تشغيل مسماة',
                                'نسبة الفلاح منشورة',
                                'مقارنات سوق موثّقة',
                            ].map((item) => (
                                <span
                                    key={item}
                                    className="flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm text-muted-foreground"
                                >
                                    <Wheat aria-hidden="true" className="size-3.5 text-primary" />
                                    {item}
                                </span>
                            ))}
                        </Marquee>
                    </div>
                </div>
            </section>
        </div>
    );
}
