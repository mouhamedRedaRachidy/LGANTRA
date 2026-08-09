import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import * as React from 'react';
import {
    Bell,
    Boxes,
    ClipboardList,
    LayoutDashboard,
    LogOut,
    Menu,
    Moon,
    Package,
    ShieldCheck,
    Sun,
    Truck,
    Wheat,
    X,
} from 'lucide-react';

import { useAuth, type StaffRole } from '@/hooks/use-auth';
import { useTheme } from '@/hooks/use-theme';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export interface NavItem {
    to: string;
    label: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
    roles: StaffRole[];
    count?: number;
}
const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
    {
        title: 'نظرة عامة',
        items: [
            {
                to: '/staff',
                label: 'لوحة القيادة',
                icon: LayoutDashboard,
                roles: ['sourcing', 'operations', 'operations_manager', 'hub', 'dispatch', 'transparency'],
            },
        ],
    },
    {
        title: 'تجاري',
        items: [
            {
                to: '/staff/offers',
                label: 'عروض المنتجات',
                icon: Package,
                roles: ['sourcing'],
            },
            {
                to: '/staff/orders',
                label: 'الطلبات',
                icon: ClipboardList,
                roles: ['operations', 'operations_manager'],
            },
        ],
    },
    {
        title: 'العمليات',
        items: [
            {
                to: '/staff/consolidations',
                label: 'التجميع',
                icon: Boxes,
                roles: ['operations', 'operations_manager'],
            },
            {
                to: '/staff/hub',
                label: 'الإنجاز بالهوب',
                icon: Package,
                roles: ['hub', 'operations', 'operations_manager'],
            },
            {
                to: '/staff/dispatches',
                label: 'التوصيلات',
                icon: Truck,
                roles: ['dispatch', 'operations', 'operations_manager'],
            },
        ],
    },
    {
        title: 'التدقيق',
        items: [
            {
                to: '/staff/transparency',
                label: 'الشفافية',
                icon: ShieldCheck,
                roles: ['transparency', 'operations', 'operations_manager'],
            },
        ],
    },
];

function filterItems(
    sections: typeof NAV_SECTIONS,
    roles: StaffRole[],
): typeof NAV_SECTIONS {
    return sections
        .map((section) => ({
            ...section,
            items: section.items.filter((item) =>
                item.roles.some((role) => roles.includes(role)),
            ),
        }))
        .filter((section) => section.items.length > 0);
}

export function AppLayout() {
    const { user, signOut } = useAuth();
    const { appearance, setAppearance } = useTheme();
    const [sidebarOpen, setSidebarOpen] = React.useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    React.useEffect(() => {
        setSidebarOpen(false);
        window.scrollTo(0, 0);
    }, [location.pathname]);

    if (!user) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
                <p className="text-muted-foreground">
                    خاصك تسجل الدخول باش توصل للعمليات.
                </p>
                <Button asChild>
                    <Link to="/staff/login">انتقل إلى دخول الفريق</Link>
                </Button>
            </div>
        );
    }

    const sections = filterItems(NAV_SECTIONS, user.roles);
    const toggleTheme = () =>
        setAppearance(appearance === 'dark' ? 'light' : 'dark');

    const sidebar = (
        <div className="flex h-full flex-col">
            <div className="flex h-14 items-center gap-2 border-b px-4">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Wheat aria-hidden="true" className="size-4" />
                </span>
                <span className="font-semibold">الجسر · العمليات</span>
                <Button
                    variant="ghost"
                    size="icon"
                    className="ms-auto lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="إغلاق القائمة"
                >
                    <X aria-hidden="true" />
                </Button>
            </div>
            <nav aria-label="Staff" className="flex-1 space-y-6 overflow-y-auto p-4">
                {sections.map((section) => (
                    <div key={section.title}>
                        <p className="px-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                            {section.title}
                        </p>
                        <div className="mt-2 space-y-1">
                            {section.items.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    end={item.to === '/staff'}
                                    className={({ isActive }) =>
                                        cn(
                                            'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                                            isActive
                                                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                                                : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground',
                                        )
                                    }
                                >
                                    <item.icon aria-hidden className="size-4 shrink-0" />
                                    <span className="flex-1 truncate">{item.label}</span>
                                    {typeof item.count === 'number' && item.count > 0 && (
                                        <Badge variant="secondary">{item.count}</Badge>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                ))}
            </nav>
            <div className="border-t p-4">
                <div className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{user.name}</p>
                        <p className="truncate text-xs text-muted-foreground">
                            {user.email}
                        </p>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => {
                            signOut();
                            navigate('/');
                        }}
                        aria-label="تسجيل الخروج"
                        title="تسجيل الخروج"
                    >
                        <LogOut aria-hidden="true" />
                    </Button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-background">
            <a
                href="#main-content"
                className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-2 focus:start-2"
            >
                تخطّى للوصول إلى المحتوى
            </a>

            <aside className="fixed inset-y-0 start-0 z-40 hidden w-64 border-e bg-sidebar lg:block">
                {sidebar}
            </aside>

            {sidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        type="button"
                        aria-label="إغلاق القائمة"
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside className="absolute inset-y-0 start-0 w-72 max-w-[85vw] border-e bg-sidebar shadow-xl">
                        {sidebar}
                    </aside>
                </div>
            )}

            <div className="flex min-h-screen flex-col lg:ps-64">
                <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md sm:px-6">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="فتح القائمة"
                    >
                        <Menu aria-hidden="true" />
                    </Button>
                    <Link
                        to="/"
                        className="text-sm text-muted-foreground hover:text-foreground"
                    >
                        الموقع العمومي
                    </Link>
                    <div className="ms-auto flex items-center gap-2">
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
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="الإشعارات"
                        >
                            <Bell aria-hidden="true" />
                        </Button>
                    </div>
                </header>

                <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-6xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
