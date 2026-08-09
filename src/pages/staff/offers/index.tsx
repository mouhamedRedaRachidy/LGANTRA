import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';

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
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { offerSummaries, seededOffer } from '@/data/mock-data';
import type { OfferStatus } from '@/data/types';
import { formatCasablancaDateTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

const statusStyle: Record<OfferStatus, { label: string; className: string }> = {
    draft: { label: 'مسودة', className: 'bg-secondary/60 text-foreground border-border' },
    published: { label: 'منشور', className: 'bg-success/10 text-success-foreground border-success/40' },
    superseded: { label: 'مستبدلة', className: 'bg-warning/10 text-warning-foreground border-warning/40' },
    withdrawn: { label: 'مسحوبة', className: 'bg-destructive/10 text-destructive border-destructive/40' },
};

export default function OffersIndexPage() {
    return (
        <div className="flex flex-col gap-6">
            <FadeIn>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            تجاري · موظف التزويد
                        </p>
                        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
                            عروض المنتجات
                        </h1>
                        <p className="mt-1 text-muted-foreground">
                            أنشئ، صحّح، ضع مرجعاً، انشر، استبدل، واسحب العروض.
                            العروض المنشورة للقراءة فقط.
                        </p>
                    </div>
                    <Button asChild>
                        <Link to="/staff/offers/new">
                            <Plus aria-hidden="true" />
                            أنشئ عرض
                        </Link>
                    </Button>
                </div>
            </FadeIn>

            <FadeIn>
                <Card>
                    <CardHeader>
                        <CardTitle>العروض</CardTitle>
                        <CardDescription>
                            حتى 50 من أحدث العروض، الأحدث أولاً.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="overflow-x-auto">
                            <Table aria-label="عروض المنتجات">
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>المنتج</TableHead>
                                        <TableHead>المنشأ</TableHead>
                                        <TableHead>الحالة</TableHead>
                                        <TableHead>الثمن النهائي</TableHead>
                                        <TableHead>منشور</TableHead>
                                        <TableHead className="text-end">
                                            إجراءات
                                        </TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {offerSummaries.map((offer) => {
                                        const style = statusStyle[offer.status];
                                        return (
                                            <TableRow key={offer.id}>
                                                <TableCell className="font-medium">
                                                    {offer.crop}
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {offer.origin}
                                                </TableCell>
                                                <TableCell>
                                                    <StatusBadge className={cn(style.className)}>
                                                        {style.label}
                                                    </StatusBadge>
                                                </TableCell>
                                                <TableCell>
                                                    {offer.finalPrice.formatted}
                                                    {offer.finalPriceB2B && (
                                                        <span className="ms-2 text-xs text-muted-foreground">
                                                            B2B {offer.finalPriceB2B.formatted}
                                                        </span>
                                                    )}
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {offer.publishedAt
                                                        ? formatCasablancaDateTime(offer.publishedAt)
                                                        : '—'}
                                                </TableCell>
                                                <TableCell>
                                                    <div className="flex justify-end gap-2">
                                                        {offer.canEdit && (
                                                            <Button
                                                                variant="outline"
                                                                size="sm"
                                                                asChild
                                                            >
                                                                <Link to={`/staff/offers/${offer.id}`}>
                                                                    عدّل
                                                                </Link>
                                                            </Button>
                                                        )}
                                                        {offer.canPublish && (
                                                            <Button
                                                                size="sm"
                                                                asChild
                                                            >
                                                                <Link to={`/staff/offers/${offer.id}`}>
                                                                    راجع وانشر
                                                                </Link>
                                                            </Button>
                                                        )}
                                                        {offer.id ===
                                                            seededOffer.publicId && (
                                                            <Button
                                                                variant="ghost"
                                                                size="sm"
                                                                asChild
                                                            >
                                                                <Link
                                                                    to={`/offer/${offer.id}`}
                                                                >
                                                                    العرض العمومي
                                                                    <ArrowUpRight aria-hidden="true" />
                                                                </Link>
                                                            </Button>
                                                        )}
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        );
                                    })}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            </FadeIn>

            <Card>
                <CardHeader>
                    <CardTitle>تلميح للتجريب</CardTitle>
                    <CardDescription>
                        فالتجريب الكامل، عرض الماطيشة المبذور منشور دابا.
                        المسودة للتحت هي اللي موظف التزويد خاصه يكملها قبل ما
                        ينشر.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
