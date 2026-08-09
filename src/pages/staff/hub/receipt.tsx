import { Link, useParams } from 'react-router-dom';
import * as React from 'react';
import {
    ArrowLeft,
    Boxes,
    CheckCircle2,
    PackageCheck,
    PackageX,
    RefreshCw,
    Truck,
    XCircle,
} from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { hubReceipts } from '@/data/mock-data';
import { useData } from '@/data/store';

const ALLOCATION_CARDS = [
    { id: 'grp-1', label: 'B2B · وسط', kg: 48, status: 'allocated' },
    { id: 'grp-2', label: 'B2B · المعاريف', kg: 37, status: 'allocated' },
    { id: 'grp-3', label: 'B2C · عين السبع', kg: 15, status: 'allocated' },
];

export default function HubReceiptPage() {
    const { receiptId } = useParams();
    const { hub, recordHandlingLoss, markPrepared } = useData();
    const receipt = hubReceipts.find((r) => r.reference === receiptId);
    const [lossKg, setLossKg] = React.useState('1');
    const [recordingLoss, setRecordingLoss] = React.useState(false);

    if (!receipt) {
        return (
            <div className="py-16 text-center">
                <h1 className="text-2xl font-semibold">الإيصال ما تلقاش</h1>
                <Button asChild className="mt-4">
                    <Link to="/staff/hub">رجوع للهوب</Link>
                </Button>
            </div>
        );
    }

    const recordLoss = () => {
        if (!(Number(lossKg) > 0)) {
            toast.error('كمية الخسارة خاصها تكون أكبر من الصفر');
            return;
        }
        setRecordingLoss(true);
        window.setTimeout(() => {
            recordHandlingLoss(Number(lossKg));
            setRecordingLoss(false);
            toast.success('تم تسجيل الخسارة — المخزون المتوفر تساوى');
        }, 500);
    };

    return (
        <div className="flex flex-col gap-6">
            <div>
                <Link
                    to="/staff/hub"
                    className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                    الهوب
                </Link>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">
                    مساحة عمل الإيصال
                </h1>
                <p className="mt-1 text-muted-foreground">
                    {receipt.reference} · {receipt.product} · {receipt.scope}
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader>
                        <PackageCheck aria-hidden="true" className="size-5 text-primary" />
                        <CardDescription>مستلم</CardDescription>
                        <CardTitle className="text-2xl">
                            {hub.receivedKg} كغ
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <XCircle aria-hidden="true" className="size-5 text-destructive" />
                        <CardDescription>المرفوضة بمراقبة الجودة</CardDescription>
                        <CardTitle className="text-2xl">
                            {hub.rejectedKg} كغ
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <Boxes aria-hidden="true" className="size-5 text-primary" />
                        <CardDescription>متوفر</CardDescription>
                        <CardTitle className="text-2xl">
                            {hub.availableKg} كغ
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <Truck aria-hidden="true" className="size-5 text-success-foreground" />
                        <CardDescription>مخصص / خرج</CardDescription>
                        <CardTitle className="text-2xl">
                            {hub.allocatedKg} / {hub.dispatchedKg} كغ
                        </CardTitle>
                    </CardHeader>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>التخصيصات</CardTitle>
                    <CardDescription>
                        المخزون كيبقى مخصص حتى لالاقطاف — ما كيخرجش
                        قبل الوقت.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table aria-label="التخصيصات">
                            <TableHeader>
                                <TableRow>
                                    <TableHead>المجموعة</TableHead>
                                    <TableHead>القناة</TableHead>
                                    <TableHead>الزون</TableHead>
                                    <TableHead>كغ</TableHead>
                                    <TableHead>الحالة</TableHead>
                                    <TableHead className="text-end">الحدث</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {ALLOCATION_CARDS.map((allocation) => (
                                    <TableRow key={allocation.id}>
                                        <TableCell className="font-mono font-medium">
                                            {allocation.id}
                                        </TableCell>
                                        <TableCell className="uppercase">
                                            {allocation.label.split(' · ')[0]}
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {allocation.label.split(' · ')[1]}
                                        </TableCell>
                                        <TableCell>{allocation.kg} كغ</TableCell>
                                        <TableCell>
                                            <StatusBadge>
                                                <CheckCircle2 aria-hidden="true" className="size-3" />
                                                مخصص
                                            </StatusBadge>
                                        </TableCell>
                                        <TableCell className="text-end">
                                            <Button variant="outline" size="sm" asChild>
                                                <Link to="/staff/dispatches">
                                                    شوف الخروج
                                                    <ArrowLeft aria-hidden="true" className="rotate-180 rtl:-scale-x-100" />
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <PackageX aria-hidden="true" className="size-4 text-warning-foreground" />
                            خسارة المناولة
                        </CardTitle>
                        <CardDescription>
                            سجّل المخزون التالف خلال التخزين ولا التحضير.
                            محدود بالمخزون المتوفر المتبقي.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="loss-kg">كمية الخسارة (كغ)</Label>
                            <Input
                                id="loss-kg"
                                inputMode="decimal"
                                value={lossKg}
                                onChange={(e) => setLossKg(e.target.value)}
                                disabled={recordingLoss}
                            />
                        </div>
                        <Button
                            variant="outline"
                            onClick={recordLoss}
                            disabled={recordingLoss}
                        >
                            <RefreshCw aria-hidden="true" />
                            {recordingLoss ? 'جاري التسجيل…' : 'سجّل الخسارة'}
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle2 aria-hidden="true" className="size-4 text-success-foreground" />
                            التحضير
                        </CardTitle>
                        <CardDescription>
                            حضّر التخصيصات لالاقطاف. هاد الصفحة ما
                            كتعطي حتى حدث للخروج.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <dl className="grid gap-2 text-sm">
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">المدة المستهدفة</dt>
                                <dd className="font-medium">&lt; 24h</dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">محضر</dt>
                                <dd className="flex items-center gap-2 font-medium">
                                    {hub.preparedKg} كغ
                                    {hub.preparedKg > 0 && (
                                        <StatusBadge className="bg-success/10 text-success-foreground border-success/40">
                                            <CheckCircle2 aria-hidden="true" className="size-3" />
                                            محضر
                                        </StatusBadge>
                                    )}
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">المتبقي</dt>
                                <dd className="font-medium">
                                    {hub.availableKg - hub.preparedKg} كغ
                                </dd>
                            </div>
                        </dl>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button disabled={hub.preparedKg >= hub.availableKg}>
                                    <CheckCircle2 aria-hidden="true" />
                                    علّم كمحضر
                                </Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>نعلّم المخزون كمحضر؟</DialogTitle>
                                    <DialogDescription>
                                        هاد التأكيد كيؤكد باللي جميع التخصيصات
                                        معبّأة وجاهزة لالاقطاف. الخروج كيتم
                                        فمساحة عمل الخروج.
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button
                                        onClick={() => {
                                            markPrepared();
                                            toast.success('تم تعليم المخزون كمحضر — جاهز لالاقطاف');
                                        }}
                                    >
                                        أكد
                                    </Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
