import * as React from 'react';

import { catalogSeeds, type OfferSeed } from '@/data/mock-data';
import { mad as MAD } from '@/lib/darija';
import type {
    BenchmarkObservation,
    Channel,
    ConsolidationDetail,
    ConsolidationSummary,
    DispatchStatus,
    DispatchSummary,
    HubReceipt,
    HubStockSummary,
    IntegrityStatus,
    OrderSummary,
    ProcurementRequirement,
    PublicOffer,
} from '@/data/types';

export interface ReviewResult {
    offerPublicId: string;
    crop: string;
    channel: Channel;
    quantityKg: number;
    serviceDate: string;
    unitPrice: { minor: number; formatted: string };
    total: { minor: number; formatted: string };
    deliverySlotPublicId: string;
    zoneCode: string;
}

export interface ConfirmationResult extends ReviewResult {
    reference: string;
    maskedPhone: string;
    status: 'confirmed';
    confirmedAt: string;
    nextCycleEligible: boolean;
}

export interface ReceivedPayload {
    receivedTime: string;
    receivedKg: number;
    acceptedKg: number;
    rejectedKg: number;
    grade: string | null;
    rejectionReason: string | null;
    note: string | null;
}

export interface SliceState {
    offer: PublicOffer;
    orders: OrderSummary[];
    consolidation: ConsolidationDetail | null;
    dispatches: DispatchSummary[];
    hub: HubStockSummary;
    integrity: IntegrityStatus;
    remainingQuantityKg: number;
    currentComparison: BenchmarkObservation;
    wholesaleComparison: BenchmarkObservation;
    comparisonHistory: BenchmarkObservation[];
    consolidationSummaries: ConsolidationSummary[];
    procurementRequirements: ProcurementRequirement[];
    hubReceipts: HubReceipt[];
}

interface DataState {
    slices: Record<string, SliceState>;
    activeOfferId: string;
}

interface DataStore extends SliceState {
    catalog: PublicOffer[];
    slices: Record<string, SliceState>;
    getOffer: (publicId: string) => PublicOffer | undefined;
    getSlice: (publicId: string) => SliceState | undefined;
    remainingByOffer: Record<string, number>;
    activeOfferId: string;
    setActiveOffer: (offerId: string) => void;
    reviewOrder: (payload: {
        offerPublicId: string;
        channel: Channel;
        quantityKg: number;
        deliverySlotPublicId: string;
        deliveryZone: string;
    }) => ReviewResult;
    confirmOrder: (
        review: ReviewResult,
        contact: {
            customerName: string;
            phone: string;
            email: string | null;
            businessName?: string | null;
            deliveryAddress?: string | null;
            deliveryNote?: string | null;
        },
    ) => ConfirmationResult;
    runConsolidation: (offerId?: string) => void;
    receiveProduce: (payload: ReceivedPayload, offerId?: string) => void;
    recordHandlingLoss: (kg: number, offerId?: string) => void;
    markPrepared: (offerId?: string) => void;
    runVerification: (offerId?: string) => void;
    transitionDispatch: (
        reference: string,
        status: DispatchStatus,
        opts?: { cost?: number; providerReference?: string },
        offerId?: string,
    ) => void;
}

function toSlice(seed: OfferSeed): SliceState {
    return {
        offer: seed.offer,
        orders: [...seed.orderSummaries],
        consolidation: null,
        dispatches: [...seed.dispatches],
        hub: seed.hubStockSummary,
        integrity: seed.integrityStatus,
        remainingQuantityKg: seed.offer.availableQuantityKg,
        currentComparison: seed.comparison,
        wholesaleComparison: seed.wholesaleComparison,
        comparisonHistory: seed.comparisonHistory,
        consolidationSummaries: [...seed.consolidations],
        procurementRequirements: [...seed.procurementRequirements],
        hubReceipts: [...seed.hubReceipts],
    };
}

const initialSlices = (): Record<string, SliceState> =>
    Object.fromEntries(
        Object.entries(catalogSeeds).map(([id, seed]) => [id, toSlice(seed)]),
    );

const DataContext = React.createContext<DataStore | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [state, setState] = React.useState<DataState>(() => ({
        slices: initialSlices(),
        activeOfferId: Object.values(catalogSeeds)[0].offer.publicId,
    }));

    const store = React.useMemo<DataStore>(() => {
        const updateSlice = (
            offerId: string,
            updater: (slice: SliceState) => Partial<SliceState>,
        ) => {
            setState((prev) => ({
                ...prev,
                slices: {
                    ...prev.slices,
                    [offerId]: {
                        ...prev.slices[offerId],
                        ...updater(prev.slices[offerId]),
                    },
                },
            }));
        };

        const setActiveOffer: DataStore['setActiveOffer'] = (offerId) => {
            if (!state.slices[offerId]) return;
            setState((prev) => ({ ...prev, activeOfferId: offerId }));
        };

        const getOffer: DataStore['getOffer'] = (publicId) =>
            state.slices[publicId]?.offer;

        const getSlice: DataStore['getSlice'] = (publicId) =>
            state.slices[publicId];

        const remainingByOffer: DataStore['remainingByOffer'] = Object.fromEntries(
            Object.entries(state.slices).map(([id, slice]) => [
                id,
                slice.remainingQuantityKg,
            ]),
        );

        const reviewOrder: DataStore['reviewOrder'] = (payload) => {
            const slice = state.slices[payload.offerPublicId];
            if (!slice) {
                throw new Error('The offer is no longer available.');
            }
            const offer = slice.offer;
            const slot = offer.deliverySlots.find(
                (s) => s.publicId === payload.deliverySlotPublicId,
            );
            if (!slot) {
                throw new Error('The selected delivery slot is no longer available.');
            }
            const quantityKg = payload.quantityKg;
            if (!(quantityKg > 0)) {
                throw new Error('Enter a quantity greater than zero.');
            }
            const unitPrice = offer.pricing[payload.channel].finalPrice;
            return {
                offerPublicId: offer.publicId,
                crop: offer.crop,
                channel: payload.channel,
                quantityKg,
                serviceDate: slot.serviceDate,
                unitPrice,
                total: MAD((unitPrice.minor / 100) * quantityKg, 'total'),
                deliverySlotPublicId: slot.publicId,
                zoneCode: payload.deliveryZone,
            };
        };

        const confirmOrder: DataStore['confirmOrder'] = (review, contact) => {
            const slice = state.slices[review.offerPublicId];
            if (!slice) {
                throw new Error('The offer is no longer available.');
            }
            if (!contact.customerName || !contact.phone) {
                throw new Error('Name and phone are required to confirm.');
            }
            if (slice.remainingQuantityKg - review.quantityKg < 0) {
                throw new Error('Not enough quantity remains for this offer.');
            }
            const reference = `ORD-${Math.random().toString(36).slice(2, 6).toUpperCase()}${Math.floor(Math.random() * 10)}`;
            const confirmedAt = new Date().toISOString();
            const order: OrderSummary = {
                reference,
                channel: review.channel,
                crop: review.crop,
                quantityKg: review.quantityKg,
                unitPrice: review.unitPrice,
                total: review.total,
                zone: review.zoneCode,
                serviceDate: review.serviceDate,
                status: 'confirmed',
                nextCycleEligible: true,
                confirmedAt,
            };
            updateSlice(review.offerPublicId, (prev) => ({
                orders: [order, ...prev.orders],
                remainingQuantityKg: prev.remainingQuantityKg - review.quantityKg,
            }));
            return {
                ...review,
                reference,
                maskedPhone: contact.phone.slice(0, 4) + ' •••• ' + contact.phone.slice(-2),
                status: 'confirmed',
                confirmedAt,
                nextCycleEligible: true,
            };
        };

        const runConsolidation: DataStore['runConsolidation'] = (offerId) => {
            const id = offerId ?? state.activeOfferId;
            const slice = state.slices[id];
            if (!slice) return;
            const confirmed = slice.orders.filter((o) => o.status === 'confirmed');
            const sourceKg = confirmed.reduce((sum, o) => sum + o.quantityKg, 0);
            const serviceDate =
                slice.offer.deliverySlots[0]?.serviceDate ??
                slice.offer.publicId.split('-').slice(1).join('-');
            const consolidatedId = `con-${serviceDate}`;
            const detail: ConsolidationDetail = {
                id: consolidatedId,
                serviceDate,
                status: 'completed',
                trigger: 'manual',
                cutoff: `${serviceDate}T00:00:00+01:00`,
                sourceOrders: confirmed.length,
                sourceKg,
                includedOrders: confirmed.length,
                includedKg: sourceKg,
                excludedOrders: 0,
                requirementCount: 1,
                groupCount: 3,
                reconciliationStatus: 'reconciled',
                failureLabel: null,
                candidates: [],
                procurementRequirements: [
                    {
                        reference: 'PROC-REQ-1001',
                        product: slice.offer.crop,
                        requiredKg: sourceKg,
                        status: 'outstanding',
                    },
                ],
                deliveryGroups: slice.offer.deliveryZones.map((z, i) => ({
                    id: `grp-${i + 1}`,
                    channel: i === 2 ? 'b2c' : 'b2b',
                    zone: z.label,
                    orderCount: 4,
                    totalKg: 48,
                    status: 'allocated',
                })),
            };
            updateSlice(id, (prev) => ({
                consolidation: detail,
                orders: prev.orders.map((o) =>
                    o.status === 'confirmed'
                        ? { ...o, status: 'grouped' as const, nextCycleEligible: false }
                        : o,
                ),
                consolidationSummaries: [
                    { ...detail, id: consolidatedId } as ConsolidationSummary,
                    ...prev.consolidationSummaries.filter(
                        (c) => c.id !== consolidatedId,
                    ),
                ],
            }));
        };

        const receiveProduce: DataStore['receiveProduce'] = (payload, offerId) => {
            const id = offerId ?? state.activeOfferId;
            updateSlice(id, (prev) => ({
                offer: {
                    ...prev.offer,
                    availableQuantityKg: payload.acceptedKg,
                },
                hub: {
                    ...prev.hub,
                    receivedKg: payload.receivedKg,
                    rejectedKg: payload.rejectedKg,
                    availableKg: payload.acceptedKg,
                },
            }));
        };

        const recordHandlingLoss: DataStore['recordHandlingLoss'] = (kg, offerId) => {
            const id = offerId ?? state.activeOfferId;
            const slice = state.slices[id];
            if (!slice) return;
            const loss = Math.max(0, Math.min(kg, slice.hub.availableKg));
            if (loss === 0) return;
            updateSlice(id, (prev) => ({
                hub: {
                    ...prev.hub,
                    damagedKg: prev.hub.damagedKg + loss,
                    availableKg: prev.hub.availableKg - loss,
                },
            }));
        };

        const markPrepared: DataStore['markPrepared'] = (offerId) => {
            const id = offerId ?? state.activeOfferId;
            updateSlice(id, (prev) => ({
                hub: {
                    ...prev.hub,
                    preparedKg: prev.hub.availableKg,
                },
            }));
        };

        const runVerification: DataStore['runVerification'] = (offerId) => {
            const id = offerId ?? state.activeOfferId;
            updateSlice(id, (prev) => ({
                integrity: {
                    ...prev.integrity,
                    status: 'valid',
                    isStale: false,
                    lastVerifiedAt: new Date().toISOString(),
                },
            }));
        };

        const transitionDispatch: DataStore['transitionDispatch'] = (
            reference,
            status,
            opts,
            offerId,
        ) => {
            const id = offerId ?? state.activeOfferId;
            updateSlice(id, (prev) => ({
                dispatches: prev.dispatches.map((d) =>
                    d?.reference === reference
                        ? {
                              ...d,
                              status,
                              cost: opts?.cost != null ? MAD(opts.cost, 'total') : d.cost,
                              providerReference:
                                  opts?.providerReference ?? d.providerReference,
                          }
                        : d,
                ),
            }));
        };

        const active = state.slices[state.activeOfferId];

        return {
            ...active,
            catalog: Object.values(state.slices).map((s) => s.offer),
            slices: state.slices,
            getOffer,
            getSlice,
            remainingByOffer,
            activeOfferId: state.activeOfferId,
            setActiveOffer,
            reviewOrder,
            confirmOrder,
            runConsolidation,
            receiveProduce,
            recordHandlingLoss,
            markPrepared,
            runVerification,
            transitionDispatch,
        };
    }, [state]);

    return (
        <DataContext.Provider value={store}>{children}</DataContext.Provider>
    );
}

export function useData(): DataStore {
    const context = React.useContext(DataContext);
    if (context === null) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}

export { MAD };
