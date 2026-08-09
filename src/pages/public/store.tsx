import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, HandCoins, Sprout, TrendingDown, Truck } from 'lucide-react';

import { FadeIn, StaggerGroup, StaggerItem } from '@/components/motion';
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

export default function StorePage() {
    const { catalog, getSlice, remainingByOffer } = useData();

    return (
        <div>
            <section className="border-b bg-secondary/40 py-16 sm:py-20">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="mx-auto max-w-2xl text-center">
                        <DemoBadge />
                        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                            الخضرة اللي كتشري ب 8 دراهم، عند الفلاح بـ 2 دراهم
                        </h1>
                        <p className="mt-4 text-lg text-muted-foreground text-pretty">
                            هاد هو الفراغ اللي كاين فالسلسلة — الثمن كيتضاعف
                            من باب المزرعة حتى الطابلة ديالك. كنوريو ليك كل
                            درهم: شحال كيربح الفلاح، شحال كتخلصي، وشحال
                            كيتوفّر مقابل السوق.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
                            <span className="flex items-center gap-2 rounded-full border bg-card px-4 py-1.5">
                                <HandCoins aria-hidden="true" className="size-4 text-primary" />
                                عند الفلاح: ~2 درهم/كغ
                            </span>
                            <span className="flex items-center gap-2 rounded-full border bg-card px-4 py-1.5">
                                <TrendingDown aria-hidden="true" className="size-4 text-primary" />
                                فالسوق: ~8 دراهم/كغ
                            </span>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <section aria-label="Catalog" className="py-14 sm:py-16">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                                كتالوج اليوم
                            </h2>
                            <p className="mt-1 text-muted-foreground">
                                كل منتج بصورة، بثمن شفاف، وبالمقارنة مع السوق
                                المرجعي.
                            </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {catalog.length} منتجات متوفرة · كازا
                        </p>
                    </FadeIn>

                    <StaggerGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {catalog.map((offer) => {
                            const slice = getSlice(offer.publicId);
                            if (!slice) return null;
                            const remaining = remainingByOffer[offer.publicId] ?? 0;
                            return (
                                <StaggerItem key={offer.publicId} className="h-full">
                                    <Link to={`/offer/${offer.publicId}`} className="block h-full">
                                        <Card className="group h-full overflow-hidden">
                                            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                                                <img
                                                    src={offer.imageUrl}
                                                    alt={offer.crop}
                                                    loading="lazy"
                                                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent" />
                                                <div className="absolute bottom-3 start-3 flex flex-wrap gap-2">
                                                    <Badge
                                                        variant="secondary"
                                                        className="bg-background/90 backdrop-blur"
                                                    >
                                                        {offer.origin}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <CardHeader>
                                                <div className="flex items-start justify-between gap-3">
                                                    <div>
                                                        <CardTitle className="text-xl">
                                                            {offer.crop}
                                                        </CardTitle>
                                                        <CardDescription className="mt-1">
                                                            {remaining} كغ متوفرة
                                                        </CardDescription>
                                                    </div>
                                                    <p className="text-2xl font-semibold tracking-tight text-primary">
                                                        {offer.pricing.b2c.finalPrice.formatted}
                                                    </p>
                                                </div>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="grid gap-2 text-sm">
                                                    <div className="flex items-center justify-between rounded-md bg-secondary/50 px-3 py-2">
                                                        <span className="text-muted-foreground">
                                                            عند الفلاح
                                                        </span>
                                                        <span className="font-medium">
                                                            {offer.pricing.b2c.farmerPayment.formatted}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between rounded-md bg-destructive/5 px-3 py-2">
                                                        <span className="text-muted-foreground">
                                                            السوق المرجعي
                                                        </span>
                                                        <span className="font-medium text-destructive">
                                                            {slice.currentComparison.benchmarkPrice.formatted}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between border-t pt-2">
                                                        <span className="text-muted-foreground">
                                                            توفيرك
                                                        </span>
                                                        <span className="font-medium text-primary">
                                                            {slice.currentComparison.saving.formatted} ·{' '}
                                                            {slice.currentComparison.savingPercentage}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between text-xs">
                                                        <span className="text-muted-foreground">
                                                            نسبة الفلاح
                                                        </span>
                                                        <span>
                                                            {slice.currentComparison.farmerSharePercentage}
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                                                    شوف كيفاش تبنى الثمن
                                                    <ArrowRight
                                                        aria-hidden="true"
                                                        className="size-4 rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                </StaggerItem>
                            );
                        })}
                    </StaggerGroup>
                </div>
            </section>

            <section aria-labelledby="how-heading" className="border-t py-14 sm:py-16">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
                    <FadeIn className="mx-auto max-w-2xl text-center">
                        <h2
                            id="how-heading"
                            className="text-2xl font-semibold tracking-tight sm:text-3xl"
                        >
                            كيفاش كنهبطو الفرق؟
                        </h2>
                        <p className="mt-3 text-muted-foreground">
                            ماشي بالتساهل فالفلاح ولا بالغش فالوزن — بل سلسلة
                            قصيرة ومسيطر عليها.
                        </p>
                    </FadeIn>

                    <StaggerGroup className="mt-10 grid gap-4 md:grid-cols-3">
                        {[
                            {
                                icon: Sprout,
                                title: 'شراء مباشر من الفلاح',
                                description:
                                    'كنشريو الثمن من عند الفلاح مباشرة — بلا وسطاء كيزيدو من الثمن من غير ما يزيدو فالمنتج.',
                            },
                            {
                                icon: Truck,
                                title: 'تجميع وتوصيل موحّد',
                                description:
                                    'طلبات الحيّ كيتجمعو فمخطط توصيل واحد، فالأعمال والتوصيل الفردي كيقلو التولة.',
                            },
                            {
                                icon: BadgeCheck,
                                title: 'كل درهم موثّق',
                                description:
                                    'ثمن الفلاح، التكاليف، والهامش كيتنشرو فكل منتج — وكيتوثقو فتاريخ مقاوم للتلاعب.',
                            },
                        ].map((item) => (
                            <StaggerItem key={item.title}>
                                <Card className="h-full">
                                    <CardHeader>
                                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <item.icon aria-hidden="true" className="size-5" />
                                        </span>
                                        <CardTitle>{item.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-sm text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerGroup>

                    <FadeIn className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <Button asChild size="lg">
                            <Link to="/transparency">
                                شوف لوحة الشفافية الكاملة
                            </Link>
                        </Button>
                    </FadeIn>
                </div>
            </section>
        </div>
    );
}
