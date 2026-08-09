import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import * as React from 'react';
import { ArrowRight, Menu, Moon, Sun, Wheat, X } from 'lucide-react';

import { AuroraBackground } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { useTheme } from '@/hooks/use-theme';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
    { to: '/', label: 'الرئيسية' },
    { to: '/store', label: 'الخضرة اليوم' },
    { to: '/offer/tmt-2026-08-10', label: 'الشفافية ديال المنتج' },
    { to: '/transparency', label: 'الشفافية والتأثير' },
];

export function PublicLayout() {
    const { user } = useAuth();
    const { appearance, setAppearance } = useTheme();
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const location = useLocation();

    React.useEffect(() => {
        setMobileOpen(false);
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const toggleTheme = () =>
        setAppearance(appearance === 'dark' ? 'light' : 'dark');

    return (
        <div className="flex min-h-screen flex-col bg-background">
            <a
                href="#main-content"
                className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-2 focus:start-2"
            >
                تخطّى للوصول إلى المحتوى
            </a>

            <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
                <nav
                    aria-label="Primary"
                    className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
                >
                    <Link
                        to="/"
                        className="flex items-center gap-2 font-semibold"
                    >
                        <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Wheat aria-hidden="true" className="size-4" />
                        </span>
                        <span className="hidden sm:inline">الجسر</span>
                        <span className="text-muted-foreground sm:hidden">
                            الجسر
                        </span>
                    </Link>

                    <div className="hidden items-center gap-1 md:flex">
                        {NAV_ITEMS.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === '/'}
                                className={({ isActive }) =>
                                    cn(
                                        'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                        isActive
                                            ? 'bg-secondary text-foreground'
                                            : 'text-muted-foreground hover:text-foreground',
                                    )
                                }
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleTheme}
                            aria-label="تبديل المظهر"
                        >
                            {appearance === 'dark' ? (
                                <Sun aria-hidden="true" />
                            ) : (
                                <Moon aria-hidden="true" />
                            )}
                        </Button>
                        {user ? (
                            <Button asChild variant="outline" size="sm">
                                <Link to="/staff">
                                    العمليات
                                    <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
                                </Link>
                            </Button>
                        ) : (
                            <Button asChild variant="outline" size="sm">
                                <Link to="/staff/login">دخول الفريق</Link>
                            </Button>
                        )}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileOpen((v) => !v)}
                            aria-expanded={mobileOpen}
                            aria-label="فتح القائمة"
                        >
                            {mobileOpen ? (
                                <X aria-hidden="true" />
                            ) : (
                                <Menu aria-hidden="true" />
                            )}
                        </Button>
                    </div>
                </nav>

                {mobileOpen && (
                    <div className="border-t bg-background md:hidden">
                        <nav
                            aria-label="Mobile"
                            className="flex flex-col gap-1 px-4 py-3"
                        >
                            {NAV_ITEMS.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    end={item.to === '/'}
                                    className={({ isActive }) =>
                                        cn(
                                            'rounded-md px-3 py-2 text-sm font-medium',
                                            isActive
                                                ? 'bg-secondary text-foreground'
                                                : 'text-muted-foreground',
                                        )
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </nav>
                    </div>
                )}
            </header>

            <main id="main-content" className="flex-1">
                <Outlet />
            </main>

            <footer className="border-t">
                <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-start md:justify-between">
                    <div className="max-w-sm">
                        <p className="flex items-center gap-2 font-semibold">
                            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                                <Wheat aria-hidden="true" className="size-3.5" />
                            </span>
                            الجسر
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                            موزّع فلاحي شفاف كيربط الفلاحين المغاربة بالشاريين
                            والمستهلكين فكازا — كل درهم مشروح.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-8 text-sm">
                        <div>
                            <p className="font-medium">استكشف</p>
                            <ul className="mt-2 space-y-2 text-muted-foreground">
                                <li>
                                    <Link className="hover:text-foreground" to="/store">
                                        خضرة اليوم
                                    </Link>
                                </li>
                                <li>
                                    <Link className="hover:text-foreground" to="/transparency">
                                        الشفافية والتأثير
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <p className="font-medium">العمليات</p>
                            <ul className="mt-2 space-y-2 text-muted-foreground">
                                <li>
                                    <Link className="hover:text-foreground" to="/staff/login">
                                        دخول الفريق
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="border-t">
                    <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-6">
                        <p>
                            © 2026 الجسر · الدار البيضاء، المغرب · الأثمنة
                            بالدرهم
                        </p>
                        <p>
                            عرض لتظاهرة (هاكاثون) — بعض الأرقام بيانات تجريبية
                            للمثال.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export function PublicHero() {
    return (
        <AuroraBackground className="relative border-b">
            <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="mx-auto w-fit rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                        الدار البيضاء · المغرب · الأثمنة بالدرهم
                    </p>
                    <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                        كل درهم بين{' '}
                        <span className="text-primary">باب المزرعة</span> ودارك
                        — مشروح.
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-pretty">
                        كنحولو يد بيد من الوسط الغامض فالسلسلة لموزّع واحد
                        مسؤول. الفلاح كيربح كتر، الشاري كيخلص أقل، والسلسلة
                        كاملة واضحة.
                    </p>
                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Button asChild size="lg" className="w-full sm:w-auto">
                            <Link to="/store">
                                شوف خضرة اليوم
                                <ArrowRight aria-hidden="true" className="rtl:-scale-x-100" />
                            </Link>
                        </Button>
                        <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="w-full sm:w-auto"
                        >
                            <Link to="/transparency">
                                شوف كيفاش تبنات الثمنة
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </AuroraBackground>
    );
}
