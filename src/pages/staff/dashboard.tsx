import { Link } from 'react-router-dom';
import type { ComponentType } from 'react';
import {
    ArrowRight,
    Boxes,
    ClipboardList,
    Package,
    ShieldCheck,
    Sprout,
    Truck,
} from 'lucide-react';

import { FadeIn, StaggerGroup, StaggerItem } from '@/components/motion';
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
import { hubReceipts } from '@/data/mock-data';
import { useAuth, type StaffRole } from '@/hooks/use-auth';

export default function StaffDashboardPage() {
    const { user } = useAuth();
    const { orders, consolidation, dispatches } = useData();

    const confirmedOrders = orders.filter((o) => o.status === 'confirmed').length;
    const outstandingProcurement = hubReceipts.filter(
        (r) => r.status === 'draft',
    ).length;
    const readyDispatches = dispatches.filter((d) => d.status === 'ready').length;

    const attentionCards: {
        to: string;
        icon: ComponentType<{ className?: string }>;
        label: string;
        count: number;
        roles: StaffRole[];
    }[] = [
        {
            to: '/staff/offers',
            icon: Package,
            label: 'مسودات كتسنى النشر',
            count: 1,
            roles: ['sourcing'] as StaffRole[],
        },        {
            to: '/staff/orders',
            icon: ClipboardList,
            label: 'الطلبات المؤكدة',
            count: confirmedOrders,
            roles: ['operations', 'operations_manager'] as StaffRole[],
        },
        {
            to: '/staff/consolidations',
            icon: Boxes,
            label: 'دورات كتسنى القرار',
            count: consolidation === null ? 1 : 0,
            roles: ['operations', 'operations_manager'] as StaffRole[],
        },
        {
            to: '/staff/hub',
            icon: Sprout,
            label: 'إيصالات متأخرة',
            count: outstandingProcurement,
            roles: ['hub', 'operations', 'operations_manager'] as StaffRole[],
        },
        {
            to: '/staff/dispatches',
            icon: Truck,
            label: 'توصيلات جاهزة',
            count: readyDispatches,
            roles: ['dispatch', 'operations', 'operations_manager'] as StaffRole[],
        },
        {
            to: '/staff/transparency',
            icon: ShieldCheck,
            label: 'نزاهة قديمة / غير متحققة',
            count: 1,
            roles: ['transparency', 'operations', 'operations_manager'] as StaffRole[],
        },
    ].filter((card) =>
        card.roles.some((role) => user?.roles.includes(role)),
    );

    return (
        <div className="flex flex-col gap-8">
            <FadeIn>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            مرحباً بعودتك، {user?.name}
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            لوحة قيادة العمليات
                        </h1>
                        <p className="mt-1 max-w-2xl text-muted-foreground">
                            شنو اللي كيحتاج الانتباه دابا، مع روابط لصفحات
                            الوحدات المفلترة من قبل.
                        </p>
                    </div>
                    <Badge variant="secondary">موظف تجريبي · وصول كامل</Badge>
                </div>
            </FadeIn>

            <section aria-labelledby="attention-heading">
                <h2 id="attention-heading" className="text-lg font-semibold">
                    كيتطلب الانتباه
                </h2>
                <StaggerGroup className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {attentionCards.map((card) => (
                        <StaggerItem key={card.to}>
                            <Card className="h-full">
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                            <card.icon aria-hidden="true" className="size-5" />
                                        </span>
                                        <Badge variant="secondary">
                                            {card.count}
                                        </Badge>
                                    </div>
                                    <CardTitle className="mt-3 text-base">
                                        {card.label}
                                    </CardTitle>
                                    <CardDescription>
                                        {card.count === 0
                                            ? 'ما كاين حتى حاجة لتدير هنا.'
                                            : 'حلّ صفحة الوحدة المفلترة باش تتصرف.'}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button asChild variant="outline" size="sm">
                                        <Link to={card.to}>
                                            حلّ
                                            <ArrowRight
                                                aria-hidden="true"
                                                className="rtl:-scale-x-100"
                                            />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </StaggerItem>
                    ))}
                </StaggerGroup>
            </section>

            <section aria-labelledby="lifecycle-heading">
                <h2 id="lifecycle-heading" className="text-lg font-semibold">
                    دورة الحياة من البداية للآخر
                </h2>
                <FadeIn className="mt-4">
                    <Card>
                        <CardContent>
                            <div className="grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
                                <Link
                                    to="/staff/offers"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">العرض منشور</p>
                                    <p className="text-xs text-muted-foreground">
                                        ابدأ من هنا: راجع عرض الماطيشة المبذور
                                    </p>
                                </Link>
                                <Link
                                    to="/staff/orders"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">الطلب مؤكد</p>
                                    <p className="text-xs text-muted-foreground">
                                        لقطات ثمن ثابتة فقائمة الطلبات
                                    </p>
                                </Link>
                                <Link
                                    to="/staff/consolidations"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">التجميع تجمّع</p>
                                    <p className="text-xs text-muted-foreground">
                                        سيّر القطع وصالح المجموعات
                                    </p>
                                </Link>
                                <Link
                                    to="/staff/hub"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">الهوب استقبل → تم التوصيل</p>
                                    <p className="text-xs text-muted-foreground">
                                        استقبل، صنّف، خصّص، حضّر
                                    </p>
                                </Link>
                                <Link
                                    to="/staff/dispatches"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">التوصيل سُلّم → توصّل</p>
                                    <p className="text-xs text-muted-foreground">
                                        كشوف B2B وتوصيلات B2C تجريبية
                                    </p>
                                </Link>
                                <Link
                                    to="/staff/transparency"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">الأثر متحقّق</p>
                                    <p className="text-xs text-muted-foreground">
                                        التحقق من السجل والمطابقة
                                    </p>
                                </Link>
                                <Link
                                    to="/transparency"
                                    className="rounded-lg border p-3 transition-colors hover:border-primary/50"
                                >
                                    <p className="font-medium">لوحة القيادة العامة</p>
                                    <p className="text-xs text-muted-foreground">
                                        شنو اللي كيشوفو أعضاء التحكيم فالنهاية
                                    </p>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </FadeIn>
            </section>
        </div>
    );
}
