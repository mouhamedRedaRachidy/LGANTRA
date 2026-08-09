import { Link, useNavigate, useParams } from 'react-router-dom';
import * as React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useData } from '@/data/store';
import { procurementRequirements } from '@/data/mock-data';

export default function HubReceivePage() {
    const { requirementId } = useParams();
    const { receiveProduce } = useData();
    const navigate = useNavigate();
    const requirement = procurementRequirements.find(
        (req) => req.reference === requirementId,
    );

    const [receivedTime, setReceivedTime] = React.useState(
        '2026-08-10T06:10',
    );
    const [receivedKg, setReceivedKg] = React.useState('100');
    const [acceptedKg, setAcceptedKg] = React.useState('96');
    const [rejectedKg, setRejectedKg] = React.useState('4');
    const [grade, setGrade] = React.useState('A');
    const [rejectionReason, setRejectionReason] = React.useState(
        'فاكهة مفرطة الحجم ومكدومة',
    );
    const [note, setNote] = React.useState('');
    const [processing, setProcessing] = React.useState(false);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    if (!requirement) {
        return (
            <div className="py-16 text-center">
                <h1 className="text-2xl font-semibold">
                    المتطلب ما تلقاش
                </h1>
                <Button asChild className="mt-4">
                    <Link to="/staff/hub">رجوع للهوب</Link>
                </Button>
            </div>
        );
    }

    const overage = Number(receivedKg) - Number(acceptedKg) - Number(rejectedKg);

    const submit = () => {
        setProcessing(true);
        setErrors({});
        window.setTimeout(() => {
            const nextErrors: Record<string, string> = {};
            if (!(Number(receivedKg) > 0)) nextErrors.receivedKg = 'الكمية المستلمة خاصها تكون أكبر من الصفر.';
            if (!(Number(acceptedKg) >= 0)) nextErrors.acceptedKg = 'الكمية المقبولة خاصها تكون صفر ولا أكثر.';
            if (!(Number(rejectedKg) >= 0)) nextErrors.rejectedKg = 'الكمية المرفوضة خاصها تكون صفر ولا أكثر.';
            if (Number(acceptedKg) + Number(rejectedKg) > Number(receivedKg)) {
                nextErrors.general =
                    'المقبول + المرفوض ما يقدرش يتجاوز المستلم.';
            }
            setErrors(nextErrors);
            if (Object.keys(nextErrors).length > 0) {
                toast.error('تحقق من الحقول الموسومة');
                setProcessing(false);
                return;
            }
            receiveProduce({
                receivedTime,
                receivedKg: Number(receivedKg),
                acceptedKg: Number(acceptedKg),
                rejectedKg: Number(rejectedKg),
                grade,
                rejectionReason: rejectionReason || null,
                note: note || null,
            });
            toast.success('تم تسجيل الإيصال — المخزون ولى صالح للخدمة');
            navigate('/staff/hub/receipt/REC-001');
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
                    استقبل المنتوج
                </h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>متطلب الشراء</CardTitle>
                    <CardDescription>
                        مرجع ثابت، منتوج، نطاق، والكمية المطلوبة.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <dl className="grid gap-3 text-sm sm:grid-cols-2">
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">المرجع</dt>
                            <dd className="font-mono">{requirement.reference}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">المنتوج</dt>
                            <dd>{requirement.product}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">النطاق</dt>
                            <dd>{requirement.scope}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4">
                            <dt className="text-muted-foreground">تاريخ الخدمة</dt>
                            <dd>{requirement.serviceDate}</dd>
                        </div>
                        <div className="flex items-baseline justify-between gap-4 font-medium">
                            <dt>الكمية المطلوبة</dt>
                            <dd>{requirement.requiredKg} كغ</dd>
                        </div>
                    </dl>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>تفاصيل الاستقبال</CardTitle>
                    <CardDescription>
                        السيرڤور كيصحّح التوازن وكيصيّف الزيادة أوتوماتيكياً.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                        <Label htmlFor="received-time">تاريخ الاستقبال</Label>
                        <Input
                            id="received-time"
                            type="datetime-local"
                            value={receivedTime}
                            onChange={(e) => setReceivedTime(e.target.value)}
                            disabled={processing}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="received-kg">الكمية المستلمة (كغ)</Label>
                        <Input
                            id="received-kg"
                            inputMode="decimal"
                            value={receivedKg}
                            onChange={(e) => setReceivedKg(e.target.value)}
                            disabled={processing}
                            aria-invalid={errors.receivedKg !== undefined}
                        />
                        <InputError message={errors.receivedKg} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="accepted-kg">الكمية المقبولة (كغ)</Label>
                        <Input
                            id="accepted-kg"
                            inputMode="decimal"
                            value={acceptedKg}
                            onChange={(e) => setAcceptedKg(e.target.value)}
                            disabled={processing}
                            aria-invalid={errors.acceptedKg !== undefined}
                        />
                        <InputError message={errors.acceptedKg} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="rejected-kg">المرفوضة بمراقبة الجودة (كغ)</Label>
                        <Input
                            id="rejected-kg"
                            inputMode="decimal"
                            value={rejectedKg}
                            onChange={(e) => setRejectedKg(e.target.value)}
                            disabled={processing}
                            aria-invalid={errors.rejectedKg !== undefined}
                        />
                        <InputError message={errors.rejectedKg} />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="grade">الدرجة المؤقتة</Label>
                        <Input
                            id="grade"
                            value={grade}
                            onChange={(e) => setGrade(e.target.value)}
                            disabled={processing}
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="rejection-reason">سبب الرفض</Label>
                        <Input
                            id="rejection-reason"
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            disabled={processing}
                        />
                    </div>
                    <div className="grid gap-2 sm:col-span-2">
                        <Label htmlFor="note">ملاحظة (اختياري)</Label>
                        <Input
                            id="note"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            disabled={processing}
                        />
                    </div>

                    {errors.general && (
                        <p className="text-sm text-destructive sm:col-span-2">
                            {errors.general}
                        </p>
                    )}

                    <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm sm:col-span-2">
                        <p className="font-medium">فحص التوازن</p>
                        <dl className="mt-2 grid gap-2">
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">مقبول + مرفوض</dt>
                                <dd>
                                    {Number(acceptedKg) + Number(rejectedKg)} كغ
                                </dd>
                            </div>
                            <div className="flex items-baseline justify-between gap-4">
                                <dt className="text-muted-foreground">الزيادة</dt>
                                <dd className={overage > 0 ? 'font-medium text-warning-foreground' : 'font-medium text-success-foreground'}>
                                    {overage} كغ
                                </dd>
                            </div>
                        </dl>
                        <p className="mt-2 text-xs text-muted-foreground">
                            الزيادة كتصيّف من طرف السيرڤور — ماشي محسوبة
                            فالمتصفح.
                        </p>
                    </div>

                    <div className="sm:col-span-2">
                        <Button onClick={submit} disabled={processing}>
                            {processing ? 'جاري التسجيل…' : (
                                <>
                                    <CheckCircle2 aria-hidden="true" />
                                    سجّل الإيصال
                                </>
                            )}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
