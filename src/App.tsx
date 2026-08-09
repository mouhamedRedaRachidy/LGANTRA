import { Navigate, Route, Routes } from 'react-router-dom';

import { AppLayout } from '@/components/layout/app-layout';
import { PublicLayout } from '@/components/layout/public-layout';
import { Toaster } from '@/components/ui/sonner';
import { DataProvider } from '@/data/store';
import { AuthProvider } from '@/hooks/use-auth';
import { ThemeProvider } from '@/hooks/use-theme';

import HomePage from '@/pages/public/home';
import OfferShowPage from '@/pages/public/offer-show';
import StorePage from '@/pages/public/store';
import TransparencyDashboardPage from '@/pages/public/transparency-dashboard';
import StaffLoginPage from '@/pages/staff/login';
import StaffDashboardPage from '@/pages/staff/dashboard';
import OffersIndexPage from '@/pages/staff/offers/index';
import OffersManagePage from '@/pages/staff/offers/manage';
import OrdersIndexPage from '@/pages/staff/orders/index';
import OrderShowPage from '@/pages/staff/orders/show';
import ConsolidationsIndexPage from '@/pages/staff/consolidations/index';
import ConsolidationShowPage from '@/pages/staff/consolidations/show';
import HubIndexPage from '@/pages/staff/hub/index';
import HubReceivePage from '@/pages/staff/hub/receive';
import HubReceiptPage from '@/pages/staff/hub/receipt';
import DispatchesIndexPage from '@/pages/staff/dispatches/index';
import DispatchShowPage from '@/pages/staff/dispatches/show';
import TransparencyIndexPage from '@/pages/staff/transparency/index';
import IndicatorsIndexPage from '@/pages/staff/transparency/indicators';

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <DataProvider>
                    <Routes>
                        <Route element={<PublicLayout />}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/store" element={<StorePage />} />
                            <Route
                                path="/offer/:publicId"
                                element={<OfferShowPage />}
                            />
                            <Route
                                path="/transparency"
                                element={<TransparencyDashboardPage />}
                            />
                        </Route>

                        <Route path="/staff/login" element={<StaffLoginPage />} />

                        <Route path="/staff" element={<AppLayout />}>
                            <Route index element={<StaffDashboardPage />} />
                            <Route path="offers" element={<OffersIndexPage />} />
                            <Route path="offers/new" element={<OffersManagePage />} />
                            <Route
                                path="offers/:offerId"
                                element={<OffersManagePage />}
                            />
                            <Route path="orders" element={<OrdersIndexPage />} />
                            <Route
                                path="orders/:reference"
                                element={<OrderShowPage />}
                            />
                            <Route
                                path="consolidations"
                                element={<ConsolidationsIndexPage />}
                            />
                            <Route
                                path="consolidations/:cycleId"
                                element={<ConsolidationShowPage />}
                            />
                            <Route path="hub" element={<HubIndexPage />} />
                            <Route
                                path="hub/receive/:requirementId"
                                element={<HubReceivePage />}
                            />
                            <Route
                                path="hub/receipt/:receiptId"
                                element={<HubReceiptPage />}
                            />
                            <Route path="dispatches" element={<DispatchesIndexPage />} />
                            <Route
                                path="dispatches/:reference"
                                element={<DispatchShowPage />}
                            />
                            <Route
                                path="transparency"
                                element={<TransparencyIndexPage />}
                            />
                            <Route
                                path="transparency/indicators"
                                element={<IndicatorsIndexPage />}
                            />
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                    <Toaster />
                </DataProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
