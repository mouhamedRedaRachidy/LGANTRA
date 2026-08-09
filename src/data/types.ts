export type Channel = 'b2c' | 'b2b';

export interface Money {
    minor: number;
    formatted: string;
}

export interface CostComponent {
    code: string;
    name: string;
    amount: Money;
}

export interface ChannelPricing {
    farmerPayment: Money;
    costs: CostComponent[];
    platformMargin: Money;
    finalPrice: Money;
    farmerSharePercentage: string;
}

export interface BenchmarkObservation {
    marketName: string;
    sourceType: 'url' | 'document' | 'field_observation';
    sourceLabel: string;
    observedAt: string;
    isDemo: boolean;
    benchmarkPrice: Money;
    platformPrice: Money;
    saving: Money;
    savingPercentage: string;
    farmerSharePercentage: string;
}

export interface PublicOffer {
    publicId: string;
    crop: string;
    origin: string;
    imageUrl: string;
    availableQuantityKg: number;
    availabilityStartsAt: string;
    availabilityEndsAt: string;
    publishedAt: string;
    isSuperseded: boolean;
    isDemo: boolean;
    farmerPayment: Money;
    costs: CostComponent[];
    platformMargin: Money;
    finalPrice: Money;
    farmerSharePercentage: string;
    pricing: Record<Channel, ChannelPricing>;
    deliverySlots: { publicId: string; label: string; serviceDate: string }[];
    deliveryZones: { code: string; label: string }[];
    canOrder: boolean;
}

export type OfferStatus = 'draft' | 'published' | 'superseded' | 'withdrawn';

export interface OperatorOfferSummary {
    id: string;
    crop: string;
    origin: string;
    status: OfferStatus;
    finalPrice: Money;
    finalPriceB2B?: Money;
    publishedAt: string | null;
    canEdit: boolean;
    canPublish: boolean;
}

export type OrderStatus =
    | 'confirmed'
    | 'grouped'
    | 'allocated'
    | 'dispatched'
    | 'delivered'
    | 'cancelled';

export interface OrderSummary {
    reference: string;
    channel: Channel;
    crop: string;
    quantityKg: number;
    unitPrice: Money;
    total: Money;
    zone: string;
    serviceDate: string;
    status: OrderStatus;
    nextCycleEligible: boolean;
    confirmedAt: string;
}

export interface OrderDetail extends OrderSummary {
    businessName: string | null;
    customerName: string | null;
    phone: string | null;
    email: string | null;
    deliveryAddress: string | null;
    deliveryNote: string | null;
    maskedPhone: string | null;
    priceSnapshot: {
        farmerPayment: Money;
        costs: CostComponent[];
        platformMargin: Money;
        finalPrice: Money;
        capturedAt: string;
    };
    transitionHistory: {
        status: OrderStatus;
        actor: 'Guest' | 'Operations staff';
        at: string;
    }[];
    canCancel: boolean;
}

export type ConsolidationStatus =
    | 'open'
    | 'processing'
    | 'awaiting_decision'
    | 'completed'
    | 'failed'
    | 'empty';
export type ConsolidationTrigger = 'scheduled' | 'manual';

export interface ConsolidationSummary {
    id: string;
    serviceDate: string;
    status: ConsolidationStatus;
    trigger: ConsolidationTrigger;
    cutoff: string;
    sourceOrders: number;
    sourceKg: number;
    includedOrders: number;
    includedKg: number;
    excludedOrders: number;
    requirementCount: number;
    groupCount: number;
    reconciliationStatus: 'reconciled' | 'unreconciled' | 'pending';
    failureLabel: string | null;
}

export interface UnderMinimumCandidate {
    id: string;
    crop: string;
    channel: Channel;
    zone: string;
    quantityKg: number;
    orderCount: number;
    minimumKg: number;
    commercialTotal: Money;
    estimatedDeliveryAllocation: Money;
}

export interface ConsolidationDetail extends ConsolidationSummary {
    candidates: UnderMinimumCandidate[];
    procurementRequirements: {
        reference: string;
        product: string;
        requiredKg: number;
        status: string;
    }[];
    deliveryGroups: {
        id: string;
        channel: Channel;
        zone: string;
        orderCount: number;
        totalKg: number;
        status: string;
    }[];
}

export interface ProcurementRequirement {
    reference: string;
    product: string;
    scope: string;
    serviceDate: string;
    requiredKg: number;
    status: 'outstanding' | 'received' | 'partial' | 'overdue';
    isOverdue: boolean;
}

export interface HubStockSummary {
    receivedKg: number;
    rejectedKg: number;
    availableKg: number;
    allocatedKg: number;
    damagedKg: number;
    dispatchedKg: number;
    preparedKg: number;
    overdueReceiptCount: number;
}

export interface HubReceipt {
    reference: string;
    product: string;
    scope: string;
    serviceDate: string;
    grade: string | null;
    receivedAt: string | null;
    receivedKg: number;
    acceptedKg: number;
    rejectedKg: number;
    status: 'draft' | 'received' | 'reconciled';
    isOverdue: boolean;
}

export type DispatchStatus =
    | 'ready'
    | 'submitted'
    | 'accepted'
    | 'picked_up'
    | 'delivered'
    | 'failed';

export interface DispatchSummary {
    reference: string;
    channel: Channel;
    provider: string;
    simulated: boolean;
    serviceDate: string;
    zone: string;
    status: DispatchStatus;
    orderCount: number;
    kilograms: number;
    cost: Money;
    providerReference: string | null;
}

export type VerificationStatus = 'valid' | 'invalid' | 'incomplete' | 'stale' | 'not_yet_verified';

export interface IntegrityStatus {
    status: VerificationStatus;
    checkedEndpoint: string;
    entryCount: number;
    lastVerifiedAt: string | null;
    isStale: boolean;
}

export interface ImpactIndicator {
    name: string;
    value: string;
    unit: string;
    reportingPeriod: string;
    updatedAt: string;
    method: string;
    evidenceReference: string;
    classification: 'Measured' | 'Estimate';
}

export interface LedgerEntry {
    id: number;
    eventType: string;
    safeReference: string;
    occurredAt: string;
    entryHash: string;
    previousHash: string;
}

export type DispatchTransition = 'submit' | 'accept' | 'pick_up' | 'deliver' | 'fail';
