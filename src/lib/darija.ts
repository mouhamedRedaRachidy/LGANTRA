export const CURRENCY_UNIT = 'درهم';

export function mad(
    value: number,
    unit: 'kg' | 'total' = 'kg',
): { minor: number; formatted: string } {
    const formatted = new Intl.NumberFormat('en-MA', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
    return {
        minor: Math.round(value * 100),
        formatted: unit === 'kg' ? `${formatted} درهم/كغ` : `${formatted} درهم`,
    };
}

export const CHANNEL_LABELS: Record<'b2b' | 'b2c', string> = {
    b2b: 'عمل',
    b2c: 'فرد',
};

export const COST_NAMES: Record<string, string> = {
    collection: 'الجمع من المزرعة',
    quality_control: 'مراقبة الجودة',
    hub_handling: 'المناولة والتخزين',
    delivery_allocation: 'حصّة التوصيل',
};

export const demoNotice =
    'بيانات تجريبية — هاد السوق المرجعي للمثال فقط، ما هوش ملاحظة سوقية حقيقية.';

export const simulatedProviderNotice =
    'مزوّد محاكى — ما تبعاتش أي طلب لـ Glovo، Yassir ولا لأي خدمة توصيل حقيقية.';

export const supersededNotice =
    'مستبدلة — مخفّاة للشفافية؛ ما هياش العرض ولا المقارنة الحالية.';

export const staleNotice =
    'التحقق قديم — ولات أحداث جداد من بعد آخر تحقق مكتمل.';

export const estimateNotice =
    'تقدير — محسوب من المنهجية والافتراضات للتحت؛ ما هوش مقاس مباشرة.';

export const verificationStatusLabels: Record<string, string> = {
    valid: 'سليم',
    invalid: 'غير سليم',
    incomplete: 'غير مكتمل',
    stale: 'قديم',
    not_yet_verified: 'ما تتحققش بعد',
};
