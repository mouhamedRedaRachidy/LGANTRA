import { Link, useNavigate } from 'react-router-dom';
import * as React from 'react';
import { Lock, Wheat } from 'lucide-react';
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
import { useAuth } from '@/hooks/use-auth';

export default function StaffLoginPage() {
    const { signIn } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = React.useState('demo@thebridge.ma');
    const [password, setPassword] = React.useState('demo');
    const [processing, setProcessing] = React.useState(false);
    const [errors, setErrors] = React.useState<Record<string, string>>({});

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        setProcessing(true);
        setErrors({});
        window.setTimeout(() => {
            if (!email.includes('@')) {
                setErrors({ email: 'دخل عنوان إيميل صحيح.' });
                setProcessing(false);
                return;
            }
            if (password.length < 4) {
                setErrors({
                    password: 'كلمة السر خاصها تكون من 4 حروف على الأقل.',
                });
                setProcessing(false);
                return;
            }
            signIn(email);
            toast.success('دخلتي بسمة موظف التجريب');
            navigate('/staff');
        }, 500);
    };

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <header className="border-b">
                <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
                    <Link to="/" className="flex items-center gap-2 font-semibold">
                        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Wheat aria-hidden="true" className="size-4" />
                        </span>
                        الجسر
                    </Link>
                    <Link
                        to="/"
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        رجوع للموقع العام
                    </Link>
                </div>
            </header>

            <main className="flex flex-1 items-center justify-center px-4 py-12">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle>تسجيل دخول الموظفين</CardTitle>
                        <CardDescription>
                            فضاء عمل العمليات للموظفين المصرّح لهم. الزبناء
                            ما يحتاجوش أي حساب.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="email">الإيميل</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) =>
                                        setEmail(event.target.value)
                                    }
                                    disabled={processing}
                                    aria-invalid={errors.email !== undefined}
                                />
                                <InputError message={errors.email} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">كلمة السر</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(event) =>
                                        setPassword(event.target.value)
                                    }
                                    disabled={processing}
                                    aria-invalid={errors.password !== undefined}
                                />
                                <InputError message={errors.password} />
                            </div>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="w-full"
                            >
                                {processing ? 'كنسجلو…' : 'تسجيل الدخول'}
                            </Button>
                            <p className="flex items-start gap-2 rounded-md bg-secondary/60 p-3 text-xs text-muted-foreground">
                                <Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                                جلسة تجريبية: الموظف المبذور عندو وصول لجميع
                                وحدات العمليات باش تتوضح الرحلة الكاملة.
                            </p>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
