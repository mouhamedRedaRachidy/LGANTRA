import { mad as MAD } from '@/lib/darija';
import type {
    BenchmarkObservation,
    ChannelPricing,
    ConsolidationDetail,
    ConsolidationSummary,
    DispatchSummary,
    HubReceipt,
    HubStockSummary,
    ImpactIndicator,
    IntegrityStatus,
    LedgerEntry,
    OfferStatus,
    OperatorOfferSummary,
    OrderDetail,
    OrderStatus,
    OrderSummary,
    ProcurementRequirement,
    PublicOffer,
} from './types';
import type { Channel } from './types';

const FARMER_PAYMENT = 2.8;
const FINAL_PRICE = 5.5;
const BENCHMARK = 8.0;
const SAVING = BENCHMARK - FINAL_PRICE; // 2.50
const SAVING_PERCENTAGE = (SAVING / BENCHMARK) * 100; // 31.25
const FARMER_SHARE_PERCENTAGE = (FARMER_PAYMENT / FINAL_PRICE) * 100; // 50.9090... => 50.91

const B2B_PRICE = 4.55;
const B2B_BENCHMARK = 6.0;
const B2B_SAVING = B2B_BENCHMARK - B2B_PRICE; // 1.45
const B2B_SAVING_PERCENTAGE = (B2B_SAVING / B2B_BENCHMARK) * 100; // 24.16...
const B2B_FARMER_SHARE_PERCENTAGE = (FARMER_PAYMENT / B2B_PRICE) * 100; // 61.53...

export const b2cPricing: ChannelPricing = {
    farmerPayment: MAD(FARMER_PAYMENT),
    costs: [
        { code: 'collection', name: 'الجمع من المزرعة', amount: MAD(0.4) },
        { code: 'quality_control', name: 'مراقبة الجودة', amount: MAD(0.1) },
        { code: 'hub_handling', name: 'المناولة والتخزين', amount: MAD(0.3) },
        { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: MAD(0.9) },
    ],
    platformMargin: MAD(1.0),
    finalPrice: MAD(FINAL_PRICE),
    farmerSharePercentage: `${FARMER_SHARE_PERCENTAGE.toFixed(2)}%`,
};

export const b2bPricing: ChannelPricing = {
    farmerPayment: MAD(FARMER_PAYMENT),
    costs: [
        { code: 'collection', name: 'الجمع من المزرعة', amount: MAD(0.35) },
        { code: 'quality_control', name: 'مراقبة الجودة', amount: MAD(0.1) },
        { code: 'hub_handling', name: 'المناولة والتخزين', amount: MAD(0.25) },
        { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: MAD(0.3) },
    ],
    platformMargin: MAD(0.75),
    finalPrice: MAD(B2B_PRICE),
    farmerSharePercentage: `${B2B_FARMER_SHARE_PERCENTAGE.toFixed(2)}%`,
};

export const seededOffer: PublicOffer = {
    publicId: 'tmt-2026-08-10',
    crop: 'ماطيشة',
    origin: 'بركان، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Red_tomato.jpg?width=640',
    availableQuantityKg: 150,
    availabilityStartsAt: '2026-08-09T08:00:00+01:00',
    availabilityEndsAt: '2026-08-10T23:59:59+01:00',
    publishedAt: '2026-08-09T07:30:00+01:00',
    isSuperseded: false,
    isDemo: true,
    farmerPayment: b2cPricing.farmerPayment,
    costs: b2cPricing.costs,
    platformMargin: b2cPricing.platformMargin,
    finalPrice: b2cPricing.finalPrice,
    farmerSharePercentage: b2cPricing.farmerSharePercentage,
    pricing: { b2c: b2cPricing, b2b: b2bPricing },
    deliverySlots: [
        {
            publicId: 'slot-1',
            label: 'الاثنين 10 غشت · الصباح (08:00–12:00)',
            serviceDate: '2026-08-10',
        },
        {
            publicId: 'slot-2',
            label: 'الاثنين 10 غشت · العشية (14:00–18:00)',
            serviceDate: '2026-08-10',
        },
    ],
    deliveryZones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    canOrder: true,
};

export const currentComparison: BenchmarkObservation = {
    marketName: 'سوق الجملة كاريه لوسط، الدار البيضاء',
    sourceType: 'field_observation',
    sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
    observedAt: '2026-08-09T06:15:00+01:00',
    isDemo: true,
    benchmarkPrice: MAD(BENCHMARK),
    platformPrice: MAD(FINAL_PRICE),
    saving: MAD(SAVING, 'kg'),
    savingPercentage: `${SAVING_PERCENTAGE.toFixed(2)}%`,
    farmerSharePercentage: `${FARMER_SHARE_PERCENTAGE.toFixed(2)}%`,
};

export const wholesaleComparison: BenchmarkObservation = {
    marketName: 'سوق الجملة للخضر والفواكه بالدار البيضاء',
    sourceType: 'field_observation',
    sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
    observedAt: '2026-08-09T07:00:00+01:00',
    isDemo: true,
    benchmarkPrice: MAD(B2B_BENCHMARK),
    platformPrice: b2bPricing.finalPrice,
    saving: MAD(B2B_SAVING, 'kg'),
    savingPercentage: `${B2B_SAVING_PERCENTAGE.toFixed(2)}%`,
    farmerSharePercentage: b2bPricing.farmerSharePercentage,
};


export const comparisonHistory: BenchmarkObservation[] = [
    {
        ...currentComparison,
        marketName: 'سوق الجملة كاريه لوسط، الدار البيضاء',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
        observedAt: '2026-08-08T06:20:00+01:00',
        benchmarkPrice: MAD(7.9),
        saving: MAD(7.9 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((7.9 - FINAL_PRICE) / 7.9).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق الحد، عين السبع',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية من طرف موظف التزويد',
        observedAt: '2026-08-07T08:05:00+01:00',
        benchmarkPrice: MAD(8.2),
        saving: MAD(8.2 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((8.2 - FINAL_PRICE) / 8.2).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق لوسط، حي المحمدي',
        sourceType: 'url',
        sourceLabel: 'نشرة الأسعار اليومية (موقع رسمي)',
        observedAt: '2026-08-06T07:40:00+01:00',
        benchmarkPrice: MAD(8.05),
        saving: MAD(8.05 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((8.05 - FINAL_PRICE) / 8.05).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق الجملة كاريه لوسط، الدار البيضاء',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
        observedAt: '2026-08-05T06:30:00+01:00',
        benchmarkPrice: MAD(7.85),
        saving: MAD(7.85 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((7.85 - FINAL_PRICE) / 7.85).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق الحد، عين السبع',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية من طرف موظف التزويد',
        observedAt: '2026-08-04T08:15:00+01:00',
        benchmarkPrice: MAD(8.15),
        saving: MAD(8.15 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((8.15 - FINAL_PRICE) / 8.15).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق لوسط، حي المحمدي',
        sourceType: 'document',
        sourceLabel: 'وثيقة مشتراة من مكتب الأبحاث',
        observedAt: '2026-08-03T09:00:00+01:00',
        benchmarkPrice: MAD(8.3),
        saving: MAD(8.3 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((8.3 - FINAL_PRICE) / 8.3).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق الجملة كاريه لوسط، الدار البيضاء',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
        observedAt: '2026-08-02T06:25:00+01:00',
        benchmarkPrice: MAD(7.95),
        saving: MAD(7.95 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((7.95 - FINAL_PRICE) / 7.95).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق الحد، عين السبع',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية من طرف موظف التزويد',
        observedAt: '2026-08-01T08:10:00+01:00',
        benchmarkPrice: MAD(8.1),
        saving: MAD(8.1 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((8.1 - FINAL_PRICE) / 8.1).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق لوسط، حي المحمدي',
        sourceType: 'url',
        sourceLabel: 'نشرة الأسعار اليومية (موقع رسمي)',
        observedAt: '2026-07-31T07:35:00+01:00',
        benchmarkPrice: MAD(7.75),
        saving: MAD(7.75 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((7.75 - FINAL_PRICE) / 7.75).toFixed(2)}`,
    },
    {
        ...currentComparison,
        marketName: 'سوق الجملة كاريه لوسط، الدار البيضاء',
        sourceType: 'field_observation',
        sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
        observedAt: '2026-07-30T06:40:00+01:00',
        benchmarkPrice: MAD(7.7),
        saving: MAD(7.7 - FINAL_PRICE, 'kg'),
        savingPercentage: `${((7.7 - FINAL_PRICE) / 7.7).toFixed(2)}`,
    },
];

const CHANNEL_PRICE: Record<Channel, number> = { b2b: B2B_PRICE, b2c: FINAL_PRICE };

function priceFor(channel: Channel, quantityKg: number) {
    const unitPrice = CHANNEL_PRICE[channel];
    return { unitPrice: MAD(unitPrice), total: MAD(unitPrice * quantityKg, 'total') };
}

const ORDER_BASE = {
    crop: 'ماطيشة',
    zone: 'كازا وسط المدينة',
};

export const orderSummaries: OrderSummary[] = [
    {
        reference: 'ORD-2F8K',
        channel: 'b2b',
        quantityKg: 40,
        ...priceFor('b2b', 40),
        serviceDate: '2026-08-10',
        status: 'confirmed',
        nextCycleEligible: true,
        confirmedAt: '2026-08-09T09:12:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-7M3Q',
        channel: 'b2c',
        quantityKg: 5,
        ...priceFor('b2c', 5),
        serviceDate: '2026-08-10',
        status: 'confirmed',
        nextCycleEligible: true,
        confirmedAt: '2026-08-09T09:14:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-9X2A',
        channel: 'b2b',
        quantityKg: 25,
        ...priceFor('b2b', 25),
        serviceDate: '2026-08-10',
        status: 'grouped',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T10:02:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-4C8T',
        channel: 'b2c',
        quantityKg: 2,
        ...priceFor('b2c', 2),
        serviceDate: '2026-08-10',
        status: 'allocated',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T10:30:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-1P5N',
        channel: 'b2b',
        quantityKg: 18,
        ...priceFor('b2b', 18),
        serviceDate: '2026-08-09',
        status: 'delivered',
        nextCycleEligible: false,
        confirmedAt: '2026-08-08T16:20:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-3D6H',
        channel: 'b2c',
        quantityKg: 3,
        ...priceFor('b2c', 3),
        serviceDate: '2026-08-10',
        status: 'grouped',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T10:05:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-6K2R',
        channel: 'b2b',
        quantityKg: 30,
        ...priceFor('b2b', 30),
        serviceDate: '2026-08-10',
        status: 'allocated',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T10:40:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-8W4V',
        channel: 'b2c',
        quantityKg: 4,
        ...priceFor('b2c', 4),
        serviceDate: '2026-08-10',
        status: 'dispatched',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T11:00:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-5T9B',
        channel: 'b2b',
        quantityKg: 22,
        ...priceFor('b2b', 22),
        serviceDate: '2026-08-09',
        status: 'delivered',
        nextCycleEligible: false,
        confirmedAt: '2026-08-08T17:10:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-2M7J',
        channel: 'b2c',
        quantityKg: 6,
        ...priceFor('b2c', 6),
        serviceDate: '2026-08-09',
        status: 'cancelled',
        nextCycleEligible: false,
        confirmedAt: '2026-08-08T18:25:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-9Q3L',
        channel: 'b2b',
        quantityKg: 12,
        ...priceFor('b2b', 12),
        serviceDate: '2026-08-10',
        status: 'grouped',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T11:15:00+01:00',
        ...ORDER_BASE,
    },
    {
        reference: 'ORD-4Z6X',
        channel: 'b2c',
        quantityKg: 8,
        ...priceFor('b2c', 8),
        serviceDate: '2026-08-10',
        status: 'allocated',
        nextCycleEligible: false,
        confirmedAt: '2026-08-09T11:30:00+01:00',
        ...ORDER_BASE,
    },
];

export const orderDetail: OrderDetail = {
    ...orderSummaries[0],
    businessName: 'مقهى لكونتوار',
    customerName: 'يوسف ب.',
    phone: '+212 661 23 45 67',
    email: null,
    deliveryAddress: null,
    deliveryNote: null,
    maskedPhone: '+212 661 •••• 67',
    priceSnapshot: {
        farmerPayment: b2bPricing.farmerPayment,
        costs: b2bPricing.costs,
        platformMargin: b2bPricing.platformMargin,
        finalPrice: b2bPricing.finalPrice,
        capturedAt: '2026-08-09T09:12:00+01:00',
    },
    transitionHistory: [
        { status: 'confirmed', actor: 'Guest', at: '2026-08-09T09:12:00+01:00' },
        {
            status: 'grouped',
            actor: 'Operations staff',
            at: '2026-08-09T09:14:00+01:00',
        },
    ],
    canCancel: true,
};

export const consolidations: ConsolidationSummary[] = [
    {
        id: 'con-2026-08-10',
        serviceDate: '2026-08-10',
        status: 'completed',
        trigger: 'scheduled',
        cutoff: '2026-08-10T00:00:00+01:00',
        sourceOrders: 20,
        sourceKg: 100,
        includedOrders: 20,
        includedKg: 100,
        excludedOrders: 0,
        requirementCount: 1,
        groupCount: 3,
        reconciliationStatus: 'reconciled',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-11',
        serviceDate: '2026-08-11',
        status: 'open',
        trigger: 'scheduled',
        cutoff: '2026-08-11T00:00:00+01:00',
        sourceOrders: 12,
        sourceKg: 47,
        includedOrders: 0,
        includedKg: 0,
        excludedOrders: 0,
        requirementCount: 0,
        groupCount: 0,
        reconciliationStatus: 'pending',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-12',
        serviceDate: '2026-08-12',
        status: 'processing',
        trigger: 'scheduled',
        cutoff: '2026-08-12T00:00:00+01:00',
        sourceOrders: 18,
        sourceKg: 82,
        includedOrders: 15,
        includedKg: 71,
        excludedOrders: 3,
        requirementCount: 1,
        groupCount: 2,
        reconciliationStatus: 'pending',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-13',
        serviceDate: '2026-08-13',
        status: 'awaiting_decision',
        trigger: 'manual',
        cutoff: '2026-08-13T00:00:00+01:00',
        sourceOrders: 9,
        sourceKg: 38,
        includedOrders: 6,
        includedKg: 24,
        excludedOrders: 3,
        requirementCount: 1,
        groupCount: 1,
        reconciliationStatus: 'unreconciled',
        failureLabel: 'طلبات أقل من الحد الأدنى',
    },
    {
        id: 'con-2026-08-09',
        serviceDate: '2026-08-09',
        status: 'completed',
        trigger: 'scheduled',
        cutoff: '2026-08-09T00:00:00+01:00',
        sourceOrders: 17,
        sourceKg: 88,
        includedOrders: 17,
        includedKg: 88,
        excludedOrders: 0,
        requirementCount: 1,
        groupCount: 3,
        reconciliationStatus: 'reconciled',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-14',
        serviceDate: '2026-08-14',
        status: 'open',
        trigger: 'scheduled',
        cutoff: '2026-08-14T00:00:00+01:00',
        sourceOrders: 5,
        sourceKg: 19,
        includedOrders: 0,
        includedKg: 0,
        excludedOrders: 0,
        requirementCount: 0,
        groupCount: 0,
        reconciliationStatus: 'pending',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-15',
        serviceDate: '2026-08-15',
        status: 'failed',
        trigger: 'scheduled',
        cutoff: '2026-08-15T00:00:00+01:00',
        sourceOrders: 6,
        sourceKg: 25,
        includedOrders: 0,
        includedKg: 0,
        excludedOrders: 6,
        requirementCount: 1,
        groupCount: 0,
        reconciliationStatus: 'unreconciled',
        failureLabel: 'فشل في تلبية طلب التزويد',
    },
    {
        id: 'con-2026-08-08',
        serviceDate: '2026-08-08',
        status: 'completed',
        trigger: 'scheduled',
        cutoff: '2026-08-08T00:00:00+01:00',
        sourceOrders: 21,
        sourceKg: 105,
        includedOrders: 21,
        includedKg: 105,
        excludedOrders: 0,
        requirementCount: 1,
        groupCount: 3,
        reconciliationStatus: 'reconciled',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-16',
        serviceDate: '2026-08-16',
        status: 'empty',
        trigger: 'scheduled',
        cutoff: '2026-08-16T00:00:00+01:00',
        sourceOrders: 0,
        sourceKg: 0,
        includedOrders: 0,
        includedKg: 0,
        excludedOrders: 0,
        requirementCount: 0,
        groupCount: 0,
        reconciliationStatus: 'pending',
        failureLabel: null,
    },
    {
        id: 'con-2026-08-07',
        serviceDate: '2026-08-07',
        status: 'completed',
        trigger: 'manual',
        cutoff: '2026-08-07T00:00:00+01:00',
        sourceOrders: 14,
        sourceKg: 66,
        includedOrders: 14,
        includedKg: 66,
        excludedOrders: 0,
        requirementCount: 1,
        groupCount: 2,
        reconciliationStatus: 'reconciled',
        failureLabel: null,
    },
];

export const consolidationDetail: ConsolidationDetail = {
    ...consolidations[0],
    candidates: [
        {
            id: 'cand-1',
            crop: 'ماطيشة',
            channel: 'b2c',
            zone: 'كازا عين السبع',
            quantityKg: 3,
            orderCount: 1,
            minimumKg: 5,
            commercialTotal: MAD(FINAL_PRICE * 3, 'total'),
            estimatedDeliveryAllocation: MAD(0.9),
        },
    ],
    procurementRequirements: [
        {
            reference: 'PROC-REQ-1001',
            product: 'ماطيشة',
            requiredKg: 100,
            status: 'outstanding',
        },
    ],
    deliveryGroups: [
        { id: 'grp-1', channel: 'b2b', zone: 'كازا وسط المدينة', orderCount: 4, totalKg: 48, status: 'allocated' },
        { id: 'grp-2', channel: 'b2b', zone: 'كازا المعاريف', orderCount: 3, totalKg: 37, status: 'allocated' },
        { id: 'grp-3', channel: 'b2c', zone: 'كازا عين السبع', orderCount: 13, totalKg: 15, status: 'allocated' },
    ],
};

export const hubStockSummary: HubStockSummary = {
    receivedKg: 100,
    rejectedKg: 4,
    availableKg: 95,
    allocatedKg: 70,
    damagedKg: 1,
    dispatchedKg: 0,
    preparedKg: 70,
    overdueReceiptCount: 3,
};

export const procurementRequirements: ProcurementRequirement[] = [
    {
        reference: 'PROC-REQ-1001',
        product: 'ماطيشة',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 100,
        status: 'outstanding',
        isOverdue: true,
    },
    {
        reference: 'PROC-REQ-1002',
        product: 'ماطيشة',
        scope: '2026-08-10 · زون وسط المدينة',
        serviceDate: '2026-08-10',
        requiredKg: 48,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'PROC-REQ-1003',
        product: 'فلفل أخضر',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 35,
        status: 'partial',
        isOverdue: false,
    },
    {
        reference: 'PROC-REQ-1004',
        product: 'بطاطس',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 60,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'PROC-REQ-1005',
        product: 'جزر',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 25,
        status: 'outstanding',
        isOverdue: true,
    },
    {
        reference: 'PROC-REQ-1006',
        product: 'بصل',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 40,
        status: 'partial',
        isOverdue: true,
    },
    {
        reference: 'PROC-REQ-1007',
        product: 'ماطيشة',
        scope: '2026-08-09 · جميع الزونات',
        serviceDate: '2026-08-09',
        requiredKg: 88,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'PROC-REQ-1008',
        product: 'فلفل أحمر',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 20,
        status: 'outstanding',
        isOverdue: true,
    },
    {
        reference: 'PROC-REQ-1009',
        product: 'كوسة',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        requiredKg: 30,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'PROC-REQ-1010',
        product: 'باذنجان',
        scope: '2026-08-11 · جميع الزونات',
        serviceDate: '2026-08-11',
        requiredKg: 22,
        status: 'partial',
        isOverdue: false,
    },
];

export const hubReceipts: HubReceipt[] = [
    {
        reference: 'REC-001',
        product: 'ماطيشة',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: null,
        receivedAt: null,
        receivedKg: 0,
        acceptedKg: 0,
        rejectedKg: 0,
        status: 'draft',
        isOverdue: true,
    },
    {
        reference: 'REC-002',
        product: 'ماطيشة',
        scope: '2026-08-10 · زون وسط المدينة',
        serviceDate: '2026-08-10',
        grade: 'A',
        receivedAt: '2026-08-09T06:10:00+01:00',
        receivedKg: 50,
        acceptedKg: 48,
        rejectedKg: 2,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'REC-003',
        product: 'بطاطس',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: 'B',
        receivedAt: '2026-08-09T06:45:00+01:00',
        receivedKg: 60,
        acceptedKg: 58,
        rejectedKg: 2,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'REC-004',
        product: 'جزر',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: null,
        receivedAt: null,
        receivedKg: 0,
        acceptedKg: 0,
        rejectedKg: 0,
        status: 'draft',
        isOverdue: true,
    },
    {
        reference: 'REC-005',
        product: 'ماطيشة',
        scope: '2026-08-09 · جميع الزونات',
        serviceDate: '2026-08-09',
        grade: 'A',
        receivedAt: '2026-08-08T06:20:00+01:00',
        receivedKg: 90,
        acceptedKg: 88,
        rejectedKg: 2,
        status: 'reconciled',
        isOverdue: false,
    },
    {
        reference: 'REC-006',
        product: 'فلفل أخضر',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: 'A',
        receivedAt: '2026-08-09T07:05:00+01:00',
        receivedKg: 35,
        acceptedKg: 33,
        rejectedKg: 2,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'REC-007',
        product: 'بصل',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: null,
        receivedAt: null,
        receivedKg: 0,
        acceptedKg: 0,
        rejectedKg: 0,
        status: 'draft',
        isOverdue: false,
    },
    {
        reference: 'REC-008',
        product: 'كوسة',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: 'B',
        receivedAt: '2026-08-09T07:30:00+01:00',
        receivedKg: 30,
        acceptedKg: 28,
        rejectedKg: 2,
        status: 'reconciled',
        isOverdue: false,
    },
    {
        reference: 'REC-009',
        product: 'فلفل أحمر',
        scope: '2026-08-10 · جميع الزونات',
        serviceDate: '2026-08-10',
        grade: 'A',
        receivedAt: '2026-08-09T08:00:00+01:00',
        receivedKg: 20,
        acceptedKg: 19,
        rejectedKg: 1,
        status: 'received',
        isOverdue: false,
    },
    {
        reference: 'REC-010',
        product: 'باذنجان',
        scope: '2026-08-11 · جميع الزونات',
        serviceDate: '2026-08-11',
        grade: null,
        receivedAt: null,
        receivedKg: 0,
        acceptedKg: 0,
        rejectedKg: 0,
        status: 'draft',
        isOverdue: true,
    },
];

export const dispatches: DispatchSummary[] = [
    {
        reference: 'DSP-5C1',
        channel: 'b2b',
        provider: 'فان الجسر · زون لوسط',
        simulated: false,
        serviceDate: '2026-08-10',
        zone: 'كازا وسط المدينة',
        status: 'ready',
        orderCount: 4,
        kilograms: 48,
        cost: MAD(120, 'total'),
        providerReference: null,
    },
    {
        reference: 'DSP-8A2',
        channel: 'b2b',
        provider: 'فان الجسر · زون المعاريف',
        simulated: false,
        serviceDate: '2026-08-10',
        zone: 'كازا المعاريف',
        status: 'submitted',
        orderCount: 3,
        kilograms: 37,
        cost: MAD(95, 'total'),
        providerReference: 'TB-MF-082',
    },
    {
        reference: 'DSP-B2C-3X9',
        channel: 'b2c',
        provider: 'مزوّد توصيل محاكى',
        simulated: true,
        serviceDate: '2026-08-10',
        zone: 'كازا عين السبع',
        status: 'ready',
        orderCount: 13,
        kilograms: 15,
        cost: MAD(25, 'total'),
        providerReference: null,
    },
    {
        reference: 'DSP-4M7',
        channel: 'b2b',
        provider: 'فان الجسر · زون لوسط',
        simulated: false,
        serviceDate: '2026-08-10',
        zone: 'كازا وسط المدينة',
        status: 'accepted',
        orderCount: 2,
        kilograms: 30,
        cost: MAD(80, 'total'),
        providerReference: 'TB-CT-041',
    },
    {
        reference: 'DSP-9R2',
        channel: 'b2c',
        provider: 'مزوّد توصيل محاكى',
        simulated: true,
        serviceDate: '2026-08-10',
        zone: 'كازا المعاريف',
        status: 'picked_up',
        orderCount: 6,
        kilograms: 9,
        cost: MAD(18, 'total'),
        providerReference: null,
    },
    {
        reference: 'DSP-2K6',
        channel: 'b2b',
        provider: 'فان الجسر · زون عين السبع',
        simulated: false,
        serviceDate: '2026-08-09',
        zone: 'كازا عين السبع',
        status: 'delivered',
        orderCount: 5,
        kilograms: 55,
        cost: MAD(135, 'total'),
        providerReference: 'TB-AS-090',
    },
    {
        reference: 'DSP-7P1',
        channel: 'b2c',
        provider: 'مزوّد توصيل محاكى',
        simulated: true,
        serviceDate: '2026-08-09',
        zone: 'كازا وسط المدينة',
        status: 'delivered',
        orderCount: 11,
        kilograms: 13,
        cost: MAD(22, 'total'),
        providerReference: null,
    },
    {
        reference: 'DSP-3X8',
        channel: 'b2b',
        provider: 'فان الجسر · زون المعاريف',
        simulated: false,
        serviceDate: '2026-08-10',
        zone: 'كازا المعاريف',
        status: 'ready',
        orderCount: 3,
        kilograms: 42,
        cost: MAD(105, 'total'),
        providerReference: null,
    },
    {
        reference: 'DSP-6N4',
        channel: 'b2c',
        provider: 'مزوّد توصيل محاكى',
        simulated: true,
        serviceDate: '2026-08-10',
        zone: 'كازا عين السبع',
        status: 'accepted',
        orderCount: 8,
        kilograms: 11,
        cost: MAD(20, 'total'),
        providerReference: null,
    },
    {
        reference: 'DSP-1V9',
        channel: 'b2b',
        provider: 'فان الجسر · زون لوسط',
        simulated: false,
        serviceDate: '2026-08-10',
        zone: 'كازا وسط المدينة',
        status: 'submitted',
        orderCount: 2,
        kilograms: 22,
        cost: MAD(70, 'total'),
        providerReference: 'TB-CT-044',
    },
];

export const integrityStatus: IntegrityStatus = {
    status: 'valid',
    checkedEndpoint: 'public:offers.show · tmt-2026-08-10',
    entryCount: 42,
    lastVerifiedAt: '2026-08-09T09:00:00+01:00',
    isStale: true,
};

export const impactIndicators: ImpactIndicator[] = [
    {
        name: 'حصة الفلاح من الثمن النهائي',
        value: '50.91%',
        unit: 'فالمية',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T07:30:00+01:00',
        method: 'ثمن الفلاح 2.80 درهم/كغ مقسوم على الثمن النهائي 5.50 درهم/كغ.',
        evidenceReference: 'مكونات ثمن عرض tmt-2026-08-10',
        classification: 'Measured',
    },
    {
        name: 'توفير الزبون مقارنة بالسوق',
        value: '2.50 درهم/كغ',
        unit: 'درهم/كغ',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T07:30:00+01:00',
        method: 'السوق المرجعي 8.00 درهم/كغ منقوص من ثمن المنصة 5.50 درهم/كغ. السوق المرجعي بيانات تجريبية لهذا العرض.',
        evidenceReference: 'ملاحظة ميدانية 2026-08-09 06:15 (تجريبية)',
        classification: 'Estimate',
    },
    {
        name: 'مجموعات التوصيل المجمّعة',
        value: '3',
        unit: 'مجموعات',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T09:00:00+01:00',
        method: 'عدد مجموعات التوصيل ديال تشغيلة التجميع ديال منتصف الليل.',
        evidenceReference: 'الدورة con-2026-08-10',
        classification: 'Measured',
    },
    {
        name: 'تخفيض الرحلات (للمثال فقط)',
        value: '12',
        unit: 'رحلات محسوبة',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T09:00:00+01:00',
        method: 'تقدير مبني على نموذج من الطلبات المجمعة مقابل رحلة لكل طلب. ما هوش مقاس بتتبع حقيقي.',
        evidenceReference: 'نموذج التجميع v1 (تقدير)',
        classification: 'Estimate',
    },
    {
        name: 'الكمية المتاحة للبيع',
        value: '150 كغ',
        unit: 'كيلوغرام',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T07:30:00+01:00',
        method: 'الكمية المعلنة في العرض بعد مراقبة الجودة.',
        evidenceReference: 'عرض tmt-2026-08-10',
        classification: 'Measured',
    },
    {
        name: 'طلبات مكدّدة بعد التجميع',
        value: '5',
        unit: 'طلبات',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T09:00:00+01:00',
        method: 'عدد الطلبات المؤكدة التي دخلت تشغيلة التجميع.',
        evidenceReference: 'السجل الترتيبي (ledger)',
        classification: 'Measured',
    },
    {
        name: 'نسبة الرفض في مراقبة الجودة',
        value: '4%',
        unit: 'فالمية',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T09:00:00+01:00',
        method: 'الكمية المرفوضة مقسومة على الكمية الواصلة للمخزن.',
        evidenceReference: 'سجل المخزن 2026-08-10',
        classification: 'Measured',
    },
    {
        name: 'الكمية المتبقية للبيع (توقع)',
        value: '55 كغ',
        unit: 'كيلوغرام',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T09:00:00+01:00',
        method: 'الكمية المتاحة بعد خصم الطلبات المقررة. تقدير غير مفروض على العموم.',
        evidenceReference: 'نموذج التوفر v2 (تقدير)',
        classification: 'Estimate',
    },
    {
        name: 'وحدات موزعة بنجاح',
        value: '17',
        unit: 'توصيلة',
        reportingPeriod: '2026-08-09',
        updatedAt: '2026-08-09T20:00:00+01:00',
        method: 'عدد توصيلات اليوم الموصوفة كمؤكدة التسليم.',
        evidenceReference: 'سجل التوصيل 2026-08-09',
        classification: 'Measured',
    },
    {
        name: 'الوقت المتوقع من المزرعة للباب',
        value: '36 ساعة',
        unit: 'ساعة',
        reportingPeriod: '2026-08-10',
        updatedAt: '2026-08-09T07:30:00+01:00',
        method: 'المدة بين جمع المحصول عند الفلاح ووصول طلب الزبون.',
        evidenceReference: 'نموذج سلسلة التوريد v1 (تقدير)',
        classification: 'Estimate',
    },
];

export const ledgerEntries: LedgerEntry[] = [
    { id: 1, eventType: 'offer.published', safeReference: 'tmt-2026-08-10', occurredAt: '2026-08-09T07:30:00+01:00', entryHash: 'a1b2c3', previousHash: 'GENESIS' },
    { id: 2, eventType: 'order.confirmed', safeReference: 'ORD-2F8K', occurredAt: '2026-08-09T09:12:00+01:00', entryHash: 'b2c3d4', previousHash: 'a1b2c3' },
    { id: 3, eventType: 'order.confirmed', safeReference: 'ORD-7M3Q', occurredAt: '2026-08-09T09:14:00+01:00', entryHash: 'c3d4e5', previousHash: 'b2c3d4' },
    { id: 4, eventType: 'consolidation.completed', safeReference: 'con-2026-08-10', occurredAt: '2026-08-10T00:01:00+01:00', entryHash: 'd4e5f6', previousHash: 'c3d4e5' },
    { id: 5, eventType: 'hub.received', safeReference: 'REC-001', occurredAt: '2026-08-10T06:10:00+01:00', entryHash: 'e5f6a7', previousHash: 'd4e5f6' },
    { id: 6, eventType: 'hub.received', safeReference: 'REC-003', occurredAt: '2026-08-10T06:45:00+01:00', entryHash: 'f6a7b8', previousHash: 'e5f6a7' },
    { id: 7, eventType: 'dispatch.submitted', safeReference: 'DSP-8A2', occurredAt: '2026-08-10T07:00:00+01:00', entryHash: 'a7b8c9', previousHash: 'f6a7b8' },
    { id: 8, eventType: 'dispatch.accepted', safeReference: 'DSP-4M7', occurredAt: '2026-08-10T07:30:00+01:00', entryHash: 'b8c9d0', previousHash: 'a7b8c9' },
    { id: 9, eventType: 'dispatch.delivered', safeReference: 'DSP-2K6', occurredAt: '2026-08-09T16:40:00+01:00', entryHash: 'c9d0e1', previousHash: 'b8c9d0' },
    { id: 10, eventType: 'offer.superseded', safeReference: 'tmt-2026-08-09', occurredAt: '2026-08-09T07:30:00+01:00', entryHash: 'd0e1f2', previousHash: 'c9d0e1' },
    { id: 11, eventType: 'order.cancelled', safeReference: 'ORD-2M7J', occurredAt: '2026-08-09T18:25:00+01:00', entryHash: 'e1f2a3', previousHash: 'd0e1f2' },
    { id: 12, eventType: 'integrity.verified', safeReference: 'public:offers.show', occurredAt: '2026-08-09T09:00:00+01:00', entryHash: 'f2a3b4', previousHash: 'e1f2a3' },
];

export const offerSummaries: OperatorOfferSummary[] = [
    {
        id: 'tmt-2026-08-10',
        crop: 'ماطيشة',
        origin: 'بركان، المغرب',
        status: 'published' as OfferStatus,
        finalPrice: MAD(FINAL_PRICE),
        finalPriceB2B: MAD(B2B_PRICE),
        publishedAt: '2026-08-09T07:30:00+01:00',
        canEdit: false,
        canPublish: false,
    },
    {
        id: 'tmt-2026-08-09',
        crop: 'ماطيشة',
        origin: 'بركان، المغرب',
        status: 'superseded' as OfferStatus,
        finalPrice: MAD(5.6),
        publishedAt: '2026-08-08T07:30:00+01:00',
        canEdit: false,
        canPublish: false,
    },
    {
        id: 'tmt-draft-2026-08-12',
        crop: 'ماطيشة',
        origin: 'بركان، المغرب',
        status: 'draft' as OfferStatus,
        finalPrice: MAD(0),
        publishedAt: null,
        canEdit: true,
        canPublish: false,
    },
    {
        id: 'ppr-2026-08-10',
        crop: 'فلفل أخضر',
        origin: 'آسفي، المغرب',
        status: 'published' as OfferStatus,
        finalPrice: MAD(6.2),
        publishedAt: '2026-08-09T08:00:00+01:00',
        canEdit: false,
        canPublish: false,
    },
    {
        id: 'pot-2026-08-10',
        crop: 'بطاطس',
        origin: 'القنيطرة، المغرب',
        status: 'published' as OfferStatus,
        finalPrice: MAD(4.8),
        publishedAt: '2026-08-09T08:15:00+01:00',
        canEdit: false,
        canPublish: false,
    },
    {
        id: 'crr-2026-08-11',
        crop: 'جزر',
        origin: 'خريبكة، المغرب',
        status: 'draft' as OfferStatus,
        finalPrice: MAD(0),
        publishedAt: null,
        canEdit: true,
        canPublish: true,
    },
    {
        id: 'onp-2026-08-09',
        crop: 'بصل',
        origin: 'سطات، المغرب',
        status: 'superseded' as OfferStatus,
        finalPrice: MAD(3.9),
        publishedAt: '2026-08-08T09:00:00+01:00',
        canEdit: false,
        canPublish: false,
    },
    {
        id: 'kws-2026-08-10',
        crop: 'كوسة',
        origin: 'الجديدة، المغرب',
        status: 'withdrawn' as OfferStatus,
        finalPrice: MAD(5.1),
        publishedAt: '2026-08-08T10:00:00+01:00',
        canEdit: false,
        canPublish: false,
    },
    {
        id: 'bfr-2026-08-11',
        crop: 'فلفل أحمر',
        origin: 'آسفي، المغرب',
        status: 'draft' as OfferStatus,
        finalPrice: MAD(0),
        publishedAt: null,
        canEdit: true,
        canPublish: true,
    },
    {
        id: 'bdr-2026-08-12',
        crop: 'باذنجان',
        origin: 'بني ملال، المغرب',
        status: 'draft' as OfferStatus,
        finalPrice: MAD(0),
        publishedAt: null,
        canEdit: true,
        canPublish: true,
    },
];

export interface OfferSeed {
    offer: PublicOffer;
    comparison: BenchmarkObservation;
    wholesaleComparison: BenchmarkObservation;
    comparisonHistory: BenchmarkObservation[];
    orderSummaries: OrderSummary[];
    consolidations: ConsolidationSummary[];
    consolidationDetail: ConsolidationDetail;
    procurementRequirements: ProcurementRequirement[];
    hubReceipts: HubReceipt[];
    dispatches: DispatchSummary[];
    hubStockSummary: HubStockSummary;
    integrityStatus: IntegrityStatus;
}

export interface ProductConfig {
    publicId: string;
    crop: string;
    origin: string;
    imageUrl: string;
    availableQuantityKg: number;
    serviceDate: string;
    publishedAt: string;
    slotLabel: string;
    zones: { code: string; label: string }[];
    b2c: {
        farmerPayment: number;
        benchmark: number;
        finalPrice: number;
        platformMargin: number;
        costs: { code: string; name: string; amount: number }[];
    };
    b2b: {
        benchmark: number;
        finalPrice: number;
        platformMargin: number;
        costs: { code: string; name: string; amount: number }[];
    };
    refSeed: number;
    reqStart: number;
    recBase: number;
    dspSeed: number;
}

function lcg(seed: number): () => number {
    let s = (seed >>> 0) || 1;
    return () => {
        s = (s * 1664525 + 1013904223) >>> 0;
        return s / 0xffffffff;
    };
}

function genRef(seed: number, length = 4): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const rand = lcg(seed);
    let out = '';
    for (let i = 0; i < length; i += 1) {
        out += chars[Math.floor(rand() * chars.length)];
    }
    return out;
}

function shiftDate(date: string, days: number): string {
    const [y, m, d] = date.split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function observedAt(date: string, hour: number, minute: number): string {
    const hh = String(hour).padStart(2, '0');
    const mm = String(minute).padStart(2, '0');
    return `${date}T${hh}:${mm}:00+01:00`;
}

function buildPricing(
    cfg: ProductConfig,
): { b2c: ChannelPricing; b2b: ChannelPricing } {
    const b2cFarmerShare = `${((cfg.b2c.farmerPayment / cfg.b2c.finalPrice) * 100).toFixed(2)}%`;
    const b2bFarmerShare = `${((cfg.b2c.farmerPayment / cfg.b2b.finalPrice) * 100).toFixed(2)}%`;
    return {
        b2c: {
            farmerPayment: MAD(cfg.b2c.farmerPayment),
            costs: cfg.b2c.costs.map((c) => ({ code: c.code, name: c.name, amount: MAD(c.amount) })),
            platformMargin: MAD(cfg.b2c.platformMargin),
            finalPrice: MAD(cfg.b2c.finalPrice),
            farmerSharePercentage: b2cFarmerShare,
        },
        b2b: {
            farmerPayment: MAD(cfg.b2c.farmerPayment),
            costs: cfg.b2b.costs.map((c) => ({ code: c.code, name: c.name, amount: MAD(c.amount) })),
            platformMargin: MAD(cfg.b2b.platformMargin),
            finalPrice: MAD(cfg.b2b.finalPrice),
            farmerSharePercentage: b2bFarmerShare,
        },
    };
}

function buildOffer(
    cfg: ProductConfig,
    pricing: { b2c: ChannelPricing; b2b: ChannelPricing },
): PublicOffer {
    return {
        publicId: cfg.publicId,
        crop: cfg.crop,
        origin: cfg.origin,
        imageUrl: cfg.imageUrl,
        availableQuantityKg: cfg.availableQuantityKg,
        availabilityStartsAt: cfg.publishedAt,
        availabilityEndsAt: `${cfg.serviceDate}T23:59:59+01:00`,
        publishedAt: cfg.publishedAt,
        isSuperseded: false,
        isDemo: true,
        farmerPayment: pricing.b2c.farmerPayment,
        costs: pricing.b2c.costs,
        platformMargin: pricing.b2c.platformMargin,
        finalPrice: pricing.b2c.finalPrice,
        farmerSharePercentage: pricing.b2c.farmerSharePercentage,
        pricing: { b2c: pricing.b2c, b2b: pricing.b2b },
        deliverySlots: [
            { publicId: 'slot-1', label: cfg.slotLabel, serviceDate: cfg.serviceDate },
        ],
        deliveryZones: cfg.zones,
        canOrder: true,
    };
}

function buildComparisons(
    cfg: ProductConfig,
    pricing: { b2c: ChannelPricing; b2b: ChannelPricing },
): { current: BenchmarkObservation; wholesale: BenchmarkObservation } {
    const b2cSaving = cfg.b2c.benchmark - cfg.b2c.finalPrice;
    const b2bSaving = cfg.b2b.benchmark - cfg.b2b.finalPrice;
    return {
        current: {
            marketName: 'سوق الجملة للخضر والفواكه بالدار البيضاء',
            sourceType: 'field_observation',
            sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
            observedAt: observedAt(shiftDate(cfg.serviceDate, -1), 6, 15),
            isDemo: true,
            benchmarkPrice: MAD(cfg.b2c.benchmark),
            platformPrice: MAD(cfg.b2c.finalPrice),
            saving: MAD(b2cSaving, 'kg'),
            savingPercentage: `${((b2cSaving / cfg.b2c.benchmark) * 100).toFixed(2)}%`,
            farmerSharePercentage: pricing.b2c.farmerSharePercentage,
        },
        wholesale: {
            marketName: 'سوق الجملة للخضر والفواكه بالدار البيضاء',
            sourceType: 'field_observation',
            sourceLabel: 'ملاحظة ميدانية يومية من طرف موظف التزويد',
            observedAt: observedAt(shiftDate(cfg.serviceDate, -1), 7, 0),
            isDemo: true,
            benchmarkPrice: MAD(cfg.b2b.benchmark),
            platformPrice: MAD(cfg.b2b.finalPrice),
            saving: MAD(b2bSaving, 'kg'),
            savingPercentage: `${((b2bSaving / cfg.b2b.benchmark) * 100).toFixed(2)}%`,
            farmerSharePercentage: pricing.b2b.farmerSharePercentage,
        },
    };
}

function buildComparisonHistory(
    cfg: ProductConfig,
    current: BenchmarkObservation,
): BenchmarkObservation[] {
    const days = [1, 2, 3];
    const deltas = [-0.1, 0.2, 0.05];
    const hours = [6, 8, 7];
    const minutes = [20, 5, 40];
    return days.map((offset, i) => {
        const date = shiftDate(cfg.serviceDate, -offset);
        const benchmark = cfg.b2c.benchmark + deltas[i];
        const saving = benchmark - cfg.b2c.finalPrice;
        return {
            ...current,
            observedAt: observedAt(date, hours[i], minutes[i]),
            benchmarkPrice: MAD(benchmark),
            saving: MAD(saving, 'kg'),
            savingPercentage: `${((saving / benchmark) * 100).toFixed(2)}%`,
        };
    });
}

function buildOrderSummaries(
    cfg: ProductConfig,
    pricing: { b2c: ChannelPricing; b2b: ChannelPricing },
): OrderSummary[] {
    const zones = cfg.zones.map((z) => z.label);
    const specs: {
        channel: Channel;
        qty: number;
        status: OrderStatus;
        daysBack: number;
        zoneIndex: number;
    }[] = [
        { channel: 'b2b', qty: 40, status: 'confirmed', daysBack: 1, zoneIndex: 0 },
        { channel: 'b2c', qty: 5, status: 'confirmed', daysBack: 1, zoneIndex: 1 },
        { channel: 'b2b', qty: 25, status: 'grouped', daysBack: 1, zoneIndex: 2 },
        { channel: 'b2c', qty: 8, status: 'allocated', daysBack: 1, zoneIndex: 1 },
        { channel: 'b2b', qty: 18, status: 'delivered', daysBack: 2, zoneIndex: 0 },
        { channel: 'b2c', qty: 3, status: 'cancelled', daysBack: 2, zoneIndex: 2 },
    ];
    return specs.map((spec, i) => {
        const unitPrice = pricing[spec.channel].finalPrice;
        const total = MAD((unitPrice.minor / 100) * spec.qty, 'total');
        const confirmedAt = observedAt(
            shiftDate(cfg.serviceDate, -spec.daysBack),
            9,
            10 + i * 3,
        );
        return {
            reference: `ORD-${genRef(cfg.refSeed + i)}`,
            channel: spec.channel,
            crop: cfg.crop,
            quantityKg: spec.qty,
            unitPrice,
            total,
            zone: zones[spec.zoneIndex % zones.length],
            serviceDate: cfg.serviceDate,
            status: spec.status,
            nextCycleEligible: spec.status === 'confirmed',
            confirmedAt,
        };
    });
}

function buildConsolidationSummaries(cfg: ProductConfig): ConsolidationSummary[] {
    const svc = cfg.serviceDate;
    const next = shiftDate(svc, 1);
    const prev = shiftDate(svc, -1);
    return [
        {
            id: `con-${svc}`,
            serviceDate: svc,
            status: 'completed',
            trigger: 'scheduled',
            cutoff: `${svc}T00:00:00+01:00`,
            sourceOrders: 20,
            sourceKg: 100,
            includedOrders: 20,
            includedKg: 100,
            excludedOrders: 0,
            requirementCount: 1,
            groupCount: 3,
            reconciliationStatus: 'reconciled',
            failureLabel: null,
        },
        {
            id: `con-${next}`,
            serviceDate: next,
            status: 'open',
            trigger: 'scheduled',
            cutoff: `${next}T00:00:00+01:00`,
            sourceOrders: 12,
            sourceKg: 47,
            includedOrders: 0,
            includedKg: 0,
            excludedOrders: 0,
            requirementCount: 0,
            groupCount: 0,
            reconciliationStatus: 'pending',
            failureLabel: null,
        },
        {
            id: `con-${prev}`,
            serviceDate: prev,
            status: 'completed',
            trigger: 'scheduled',
            cutoff: `${prev}T00:00:00+01:00`,
            sourceOrders: 17,
            sourceKg: 88,
            includedOrders: 17,
            includedKg: 88,
            excludedOrders: 0,
            requirementCount: 1,
            groupCount: 3,
            reconciliationStatus: 'reconciled',
            failureLabel: null,
        },
    ];
}

function buildConsolidationDetail(
    cfg: ProductConfig,
    summaries: ConsolidationSummary[],
): ConsolidationDetail {
    const first = summaries[0];
    return {
        ...first,
        candidates: [
            {
                id: `cand-${cfg.refSeed}`,
                crop: cfg.crop,
                channel: 'b2c',
                zone: cfg.zones[1]?.label ?? cfg.zones[0].label,
                quantityKg: 3,
                orderCount: 1,
                minimumKg: 5,
                commercialTotal: MAD(cfg.b2c.finalPrice * 3, 'total'),
                estimatedDeliveryAllocation: MAD(0.9),
            },
        ],
        procurementRequirements: [
            {
                reference: `PROC-REQ-${cfg.reqStart}`,
                product: cfg.crop,
                requiredKg: 100,
                status: 'outstanding',
            },
        ],
        deliveryGroups: cfg.zones.map((z, i) => ({
            id: `grp-${i + 1}`,
            channel: i === 2 ? 'b2c' : 'b2b',
            zone: z.label,
            orderCount: 4,
            totalKg: 48,
            status: 'allocated',
        })),
    };
}

function buildProcurementRequirements(cfg: ProductConfig): ProcurementRequirement[] {
    const svc = cfg.serviceDate;
    const prev = shiftDate(svc, -1);
    return [
        {
            reference: `PROC-REQ-${cfg.reqStart}`,
            product: cfg.crop,
            scope: `${svc} · جميع الزونات`,
            serviceDate: svc,
            requiredKg: 100,
            status: 'outstanding',
            isOverdue: true,
        },
        {
            reference: `PROC-REQ-${cfg.reqStart + 1}`,
            product: cfg.crop,
            scope: `${svc} · زون وسط المدينة`,
            serviceDate: svc,
            requiredKg: 48,
            status: 'received',
            isOverdue: false,
        },
        {
            reference: `PROC-REQ-${cfg.reqStart + 2}`,
            product: cfg.crop,
            scope: `${prev} · جميع الزونات`,
            serviceDate: prev,
            requiredKg: 88,
            status: 'received',
            isOverdue: false,
        },
    ];
}

function buildHubReceipts(cfg: ProductConfig): HubReceipt[] {
    const svc = cfg.serviceDate;
    const prev = shiftDate(svc, -1);
    const base = String(cfg.recBase).padStart(3, '0');
    return [
        {
            reference: `REC-${base}`,
            product: cfg.crop,
            scope: `${svc} · جميع الزونات`,
            serviceDate: svc,
            grade: null,
            receivedAt: null,
            receivedKg: 0,
            acceptedKg: 0,
            rejectedKg: 0,
            status: 'draft',
            isOverdue: true,
        },
        {
            reference: `REC-${base + 1}`,
            product: cfg.crop,
            scope: `${svc} · جميع الزونات`,
            serviceDate: svc,
            grade: 'A',
            receivedAt: observedAt(svc, 6, 10),
            receivedKg: 100,
            acceptedKg: 96,
            rejectedKg: 4,
            status: 'received',
            isOverdue: false,
        },
        {
            reference: `REC-${base + 2}`,
            product: cfg.crop,
            scope: `${prev} · جميع الزونات`,
            serviceDate: prev,
            grade: 'A',
            receivedAt: observedAt(prev, 6, 20),
            receivedKg: 90,
            acceptedKg: 88,
            rejectedKg: 2,
            status: 'reconciled',
            isOverdue: false,
        },
    ];
}

function buildDispatches(cfg: ProductConfig): DispatchSummary[] {
    const svc = cfg.serviceDate;
    const prev = shiftDate(svc, -1);
    const zones = cfg.zones.map((z) => z.label);
    const dsp = (i: number) => `DSP-${genRef(cfg.dspSeed + i, 3)}`;
    return [
        {
            reference: dsp(0),
            channel: 'b2b',
            provider: 'فان الجسر · زون لوسط',
            simulated: false,
            serviceDate: svc,
            zone: zones[0],
            status: 'ready',
            orderCount: 4,
            kilograms: 48,
            cost: MAD(120, 'total'),
            providerReference: null,
        },
        {
            reference: dsp(1),
            channel: 'b2c',
            provider: 'مزوّد توصيل محاكى',
            simulated: true,
            serviceDate: svc,
            zone: zones[1],
            status: 'ready',
            orderCount: 13,
            kilograms: 15,
            cost: MAD(25, 'total'),
            providerReference: null,
        },
        {
            reference: dsp(2),
            channel: 'b2b',
            provider: 'فان الجسر · زون المعاريف',
            simulated: false,
            serviceDate: svc,
            zone: zones[2],
            status: 'submitted',
            orderCount: 3,
            kilograms: 37,
            cost: MAD(95, 'total'),
            providerReference: 'TB-MF-082',
        },
        {
            reference: dsp(3),
            channel: 'b2b',
            provider: 'فان الجسر · زون لوسط',
            simulated: false,
            serviceDate: prev,
            zone: zones[0],
            status: 'delivered',
            orderCount: 5,
            kilograms: 55,
            cost: MAD(135, 'total'),
            providerReference: 'TB-AS-090',
        },
    ];
}

function buildHubStockSummary(): HubStockSummary {
    return {
        receivedKg: 100,
        rejectedKg: 4,
        availableKg: 95,
        allocatedKg: 70,
        damagedKg: 1,
        dispatchedKg: 0,
        preparedKg: 70,
        overdueReceiptCount: 1,
    };
}

function buildIntegrityStatus(cfg: ProductConfig): IntegrityStatus {
    return {
        status: 'valid',
        checkedEndpoint: `public:offers.show · ${cfg.publicId}`,
        entryCount: 42,
        lastVerifiedAt: '2026-08-09T09:00:00+01:00',
        isStale: true,
    };
}

function buildProductSeed(cfg: ProductConfig): OfferSeed {
    const pricing = buildPricing(cfg);
    const offer = buildOffer(cfg, pricing);
    const { current, wholesale } = buildComparisons(cfg, pricing);
    const consolidations = buildConsolidationSummaries(cfg);
    return {
        offer,
        comparison: current,
        wholesaleComparison: wholesale,
        comparisonHistory: buildComparisonHistory(cfg, current),
        orderSummaries: buildOrderSummaries(cfg, pricing),
        consolidations,
        consolidationDetail: buildConsolidationDetail(cfg, consolidations),
        procurementRequirements: buildProcurementRequirements(cfg),
        hubReceipts: buildHubReceipts(cfg),
        dispatches: buildDispatches(cfg),
        hubStockSummary: buildHubStockSummary(),
        integrityStatus: buildIntegrityStatus(cfg),
    };
}

const POTATO_CONFIG: ProductConfig = {
    publicId: 'pdt-2026-08-11',
    crop: 'بطاطس',
    origin: 'القنيطرة، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Potatoes.jpg?width=640',
    availableQuantityKg: 400,
    serviceDate: '2026-08-11',
    publishedAt: '2026-08-10T07:30:00+01:00',
    slotLabel: 'الثلاثاء 11 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 1.9,
        benchmark: 5.5,
        finalPrice: 3.8,
        platformMargin: 0.8,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.3 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.25 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 0.45 },
        ],
    },
    b2b: {
        benchmark: 4.2,
        finalPrice: 3.2,
        platformMargin: 0.6,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.25 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.2 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.15 },
        ],
    },
    refSeed: 23,
    reqStart: 2001,
    recBase: 101,
    dspSeed: 47,
};

const PEPPER_CONFIG: ProductConfig = {
    publicId: 'pvr-2026-08-12',
    crop: 'فلفل أحمر',
    origin: 'آسفي، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Red_Bell_Pepper.jpg?width=640',
    availableQuantityKg: 90,
    serviceDate: '2026-08-12',
    publishedAt: '2026-08-11T07:30:00+01:00',
    slotLabel: 'الأربعاء 12 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 3.2,
        benchmark: 9.0,
        finalPrice: 6.4,
        platformMargin: 1.1,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.4 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.35 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 1.25 },
        ],
    },
    b2b: {
        benchmark: 7.2,
        finalPrice: 5.3,
        platformMargin: 0.85,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.35 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.3 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.5 },
        ],
    },
    refSeed: 11,
    reqStart: 3001,
    recBase: 201,
    dspSeed: 31,
};

const ONION_CONFIG: ProductConfig = {
    publicId: 'bsl-2026-08-11',
    crop: 'بصل أحمر',
    origin: 'تازة، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Red_Onions.jpg?width=640',
    availableQuantityKg: 300,
    serviceDate: '2026-08-11',
    publishedAt: '2026-08-10T07:30:00+01:00',
    slotLabel: 'الثلاثاء 11 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 1.8,
        benchmark: 4.5,
        finalPrice: 3.2,
        platformMargin: 0.7,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.25 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.2 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 0.35 },
        ],
    },
    b2b: {
        benchmark: 3.4,
        finalPrice: 2.7,
        platformMargin: 0.5,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.2 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.15 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.15 },
        ],
    },
    refSeed: 37,
    reqStart: 4001,
    recBase: 301,
    dspSeed: 61,
};

const CARROT_CONFIG: ProductConfig = {
    publicId: 'jzr-2026-08-11',
    crop: 'جزر',
    origin: 'خريبكة، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Carrots.jpg?width=640',
    availableQuantityKg: 280,
    serviceDate: '2026-08-11',
    publishedAt: '2026-08-10T07:30:00+01:00',
    slotLabel: 'الثلاثاء 11 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 1.9,
        benchmark: 4.8,
        finalPrice: 3.5,
        platformMargin: 0.75,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.3 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.25 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 0.4 },
        ],
    },
    b2b: {
        benchmark: 3.6,
        finalPrice: 2.9,
        platformMargin: 0.55,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.25 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.2 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.15 },
        ],
    },
    refSeed: 29,
    reqStart: 5001,
    recBase: 401,
    dspSeed: 53,
};

const ZUCCHINI_CONFIG: ProductConfig = {
    publicId: 'ksa-2026-08-12',
    crop: 'كوسة',
    origin: 'الضاحيات، الدار البيضاء',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Zucchini.jpg?width=640',
    availableQuantityKg: 180,
    serviceDate: '2026-08-12',
    publishedAt: '2026-08-11T07:30:00+01:00',
    slotLabel: 'الأربعاء 12 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 2.4,
        benchmark: 6.0,
        finalPrice: 4.4,
        platformMargin: 0.85,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.3 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.25 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 0.5 },
        ],
    },
    b2b: {
        benchmark: 4.5,
        finalPrice: 3.6,
        platformMargin: 0.65,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.25 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.2 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.2 },
        ],
    },
    refSeed: 17,
    reqStart: 6001,
    recBase: 501,
    dspSeed: 71,
};

const CAULIFLOWER_CONFIG: ProductConfig = {
    publicId: 'qrb-2026-08-12',
    crop: 'قرنبيط',
    origin: 'القنيطرة، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Cauliflower.jpg?width=640',
    availableQuantityKg: 160,
    serviceDate: '2026-08-12',
    publishedAt: '2026-08-11T07:30:00+01:00',
    slotLabel: 'الأربعاء 12 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 2.2,
        benchmark: 7.0,
        finalPrice: 5.0,
        platformMargin: 1.0,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.35 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.3 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 0.55 },
        ],
    },
    b2b: {
        benchmark: 5.3,
        finalPrice: 4.1,
        platformMargin: 0.75,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.3 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.25 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.25 },
        ],
    },
    refSeed: 41,
    reqStart: 7001,
    recBase: 601,
    dspSeed: 83,
};

const EGGPLANT_CONFIG: ProductConfig = {
    publicId: 'bdn-2026-08-13',
    crop: 'باذنجان',
    origin: 'برشيد، المغرب',
    imageUrl:
        'https://commons.wikimedia.org/wiki/Special:FilePath/Eggplant.jpg?width=640',
    availableQuantityKg: 140,
    serviceDate: '2026-08-13',
    publishedAt: '2026-08-12T07:30:00+01:00',
    slotLabel: 'الخميس 13 غشت · الصباح (08:00–12:00)',
    zones: [
        { code: 'casablanca_centre', label: 'كازا وسط المدينة' },
        { code: 'casablanca_maarif', label: 'كازا المعاريف' },
        { code: 'casablanca_ain_sebaa', label: 'كازا عين السبع' },
    ],
    b2c: {
        farmerPayment: 2.3,
        benchmark: 6.5,
        finalPrice: 4.6,
        platformMargin: 0.9,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.3 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.25 },
            { code: 'delivery_allocation', name: 'التوصيل للدار (فردي)', amount: 0.55 },
        ],
    },
    b2b: {
        benchmark: 4.9,
        finalPrice: 3.7,
        platformMargin: 0.65,
        costs: [
            { code: 'collection', name: 'الجمع من المزرعة', amount: 0.25 },
            { code: 'quality_control', name: 'مراقبة الجودة', amount: 0.1 },
            { code: 'hub_handling', name: 'المناولة والتخزين', amount: 0.2 },
            { code: 'delivery_allocation', name: 'التوصيل المجمّع (بالزون)', amount: 0.2 },
        ],
    },
    refSeed: 43,
    reqStart: 8001,
    recBase: 701,
    dspSeed: 89,
};

const tomatoSeed: OfferSeed = {
    offer: seededOffer,
    comparison: currentComparison,
    wholesaleComparison: wholesaleComparison,
    comparisonHistory,
    orderSummaries,
    consolidations,
    consolidationDetail,
    procurementRequirements,
    hubReceipts,
    dispatches,
    hubStockSummary,
    integrityStatus,
};

export const catalogSeeds: Record<string, OfferSeed> = {
    [seededOffer.publicId]: tomatoSeed,
    [POTATO_CONFIG.publicId]: buildProductSeed(POTATO_CONFIG),
    [PEPPER_CONFIG.publicId]: buildProductSeed(PEPPER_CONFIG),
    [ONION_CONFIG.publicId]: buildProductSeed(ONION_CONFIG),
    [CARROT_CONFIG.publicId]: buildProductSeed(CARROT_CONFIG),
    [ZUCCHINI_CONFIG.publicId]: buildProductSeed(ZUCCHINI_CONFIG),
    [CAULIFLOWER_CONFIG.publicId]: buildProductSeed(CAULIFLOWER_CONFIG),
    [EGGPLANT_CONFIG.publicId]: buildProductSeed(EGGPLANT_CONFIG),
};

export { demoNotice, estimateNotice, simulatedProviderNotice, staleNotice, supersededNotice } from '@/lib/darija';
