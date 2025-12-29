import { v4 as uuidv4 } from 'uuid';

// --- Type Definitions ---

export interface TaxRule {
  id: string;
  name: string;
  type: 'GST' | 'TDS' | 'CESS' | 'VAT';
  rate: number;
  applicableOn: string;
  isActive: boolean;
  effectiveFrom: string;
  threshold?: number;
}

export interface PayoutSchedule {
  id: string;
  vendorTier: 'platinum' | 'gold' | 'silver' | 'bronze';
  cycle: 'daily' | 'weekly' | 'bi-weekly' | 'monthly';
  processingDay: string;
  minPayout: number;
  maxPayout: number;
  autoApprove: boolean;
  autoApproveThreshold: number;
}

export interface CommissionSlab {
  id: string;
  category: string;
  vendorTier: 'platinum' | 'gold' | 'silver' | 'bronze';
  commissionRate: number;
  minOrderValue: number;
  maxOrderValue: number;
  effectiveFrom: string;
}

export interface ReconciliationRule {
  id: string;
  name: string;
  type: 'order' | 'payment' | 'refund' | 'payout';
  autoReconcile: boolean;
  toleranceAmount: number;
  tolerancePercentage: number;
  frequency: 'realtime' | 'hourly' | 'daily';
  notifyOnMismatch: boolean;
}

export interface RefundPolicy {
  id: string;
  name: string;
  orderType: 'all' | 'prepaid' | 'cod';
  autoApproveThreshold: number;
  processingTime: number; // in hours
  refundMethod: 'original' | 'wallet' | 'both';
  requiresManagerApproval: boolean;
  managerApprovalThreshold: number;
}

export interface InvoiceSettings {
  autoGenerate: boolean;
  invoicePrefix: string;
  invoiceNumberFormat: string;
  startingNumber: number;
  includeGST: boolean;
  includeTDS: boolean;
  paymentTerms: string;
  notesTemplate: string;
  footerText: string;
}

export interface PaymentTerm {
  id: string;
  name: string;
  creditPeriod: number; // in days
  lateFeePercentage: number;
  lateFeeGracePeriod: number; // in days
  applicableTo: 'vendors' | 'customers' | 'both';
  isDefault: boolean;
}

export interface FinancialLimit {
  id: string;
  name: string;
  limitType: 'transaction' | 'daily' | 'weekly' | 'monthly';
  entityType: 'customer' | 'vendor' | 'store';
  maxAmount: number;
  currentUsage: number;
  resetDate?: string;
  alertThreshold: number;
}

export interface FinancialYear {
  startMonth: number;
  startDay: number;
  currentYear: string;
  lockPreviousYears: boolean;
}

// --- Mock Data ---

let MOCK_TAX_RULES: TaxRule[] = [
  { id: 'tax-1', name: 'GST on Groceries', type: 'GST', rate: 5.0, applicableOn: 'Groceries', isActive: true, effectiveFrom: '2024-01-01' },
  { id: 'tax-2', name: 'GST on Electronics', type: 'GST', rate: 18.0, applicableOn: 'Electronics', isActive: true, effectiveFrom: '2024-01-01' },
  { id: 'tax-3', name: 'TDS on Vendor Payments', type: 'TDS', rate: 1.0, applicableOn: 'Vendor Payouts', isActive: true, effectiveFrom: '2024-01-01', threshold: 50000 },
  { id: 'tax-4', name: 'CESS on Luxury Items', type: 'CESS', rate: 3.0, applicableOn: 'Luxury Goods', isActive: false, effectiveFrom: '2024-01-01' },
];

let MOCK_PAYOUT_SCHEDULES: PayoutSchedule[] = [
  { id: 'payout-1', vendorTier: 'platinum', cycle: 'daily', processingDay: 'Every Day', minPayout: 1000, maxPayout: 10000000, autoApprove: true, autoApproveThreshold: 500000 },
  { id: 'payout-2', vendorTier: 'gold', cycle: 'weekly', processingDay: 'Friday', minPayout: 5000, maxPayout: 5000000, autoApprove: true, autoApproveThreshold: 200000 },
  { id: 'payout-3', vendorTier: 'silver', cycle: 'bi-weekly', processingDay: '15th & 30th', minPayout: 10000, maxPayout: 1000000, autoApprove: false, autoApproveThreshold: 0 },
  { id: 'payout-4', vendorTier: 'bronze', cycle: 'monthly', processingDay: '1st of Month', minPayout: 25000, maxPayout: 500000, autoApprove: false, autoApproveThreshold: 0 },
];

let MOCK_COMMISSION_SLABS: CommissionSlab[] = [
  { id: 'comm-1', category: 'Groceries', vendorTier: 'platinum', commissionRate: 8.0, minOrderValue: 0, maxOrderValue: 999999, effectiveFrom: '2024-01-01' },
  { id: 'comm-2', category: 'Groceries', vendorTier: 'gold', commissionRate: 10.0, minOrderValue: 0, maxOrderValue: 999999, effectiveFrom: '2024-01-01' },
  { id: 'comm-3', category: 'Groceries', vendorTier: 'silver', commissionRate: 12.0, minOrderValue: 0, maxOrderValue: 999999, effectiveFrom: '2024-01-01' },
  { id: 'comm-4', category: 'Electronics', vendorTier: 'platinum', commissionRate: 5.0, minOrderValue: 0, maxOrderValue: 999999, effectiveFrom: '2024-01-01' },
  { id: 'comm-5', category: 'Electronics', vendorTier: 'gold', commissionRate: 7.0, minOrderValue: 0, maxOrderValue: 999999, effectiveFrom: '2024-01-01' },
  { id: 'comm-6', category: 'Fresh Produce', vendorTier: 'platinum', commissionRate: 15.0, minOrderValue: 0, maxOrderValue: 999999, effectiveFrom: '2024-01-01' },
];

let MOCK_RECONCILIATION_RULES: ReconciliationRule[] = [
  { id: 'recon-1', name: 'Order Reconciliation', type: 'order', autoReconcile: true, toleranceAmount: 10, tolerancePercentage: 0.5, frequency: 'daily', notifyOnMismatch: true },
  { id: 'recon-2', name: 'Payment Gateway Reconciliation', type: 'payment', autoReconcile: true, toleranceAmount: 5, tolerancePercentage: 0.1, frequency: 'realtime', notifyOnMismatch: true },
  { id: 'recon-3', name: 'Refund Reconciliation', type: 'refund', autoReconcile: false, toleranceAmount: 1, tolerancePercentage: 0.0, frequency: 'daily', notifyOnMismatch: true },
  { id: 'recon-4', name: 'Vendor Payout Reconciliation', type: 'payout', autoReconcile: false, toleranceAmount: 50, tolerancePercentage: 1.0, frequency: 'daily', notifyOnMismatch: true },
];

let MOCK_REFUND_POLICIES: RefundPolicy[] = [
  { id: 'refund-1', name: 'Standard Refund Policy', orderType: 'all', autoApproveThreshold: 500, processingTime: 24, refundMethod: 'original', requiresManagerApproval: true, managerApprovalThreshold: 5000 },
  { id: 'refund-2', name: 'Prepaid Fast Track', orderType: 'prepaid', autoApproveThreshold: 1000, processingTime: 6, refundMethod: 'wallet', requiresManagerApproval: true, managerApprovalThreshold: 10000 },
  { id: 'refund-3', name: 'COD Refund Policy', orderType: 'cod', autoApproveThreshold: 0, processingTime: 48, refundMethod: 'wallet', requiresManagerApproval: true, managerApprovalThreshold: 2000 },
];

let MOCK_INVOICE_SETTINGS: InvoiceSettings = {
  autoGenerate: true,
  invoicePrefix: 'QC-INV',
  invoiceNumberFormat: 'PREFIX-YYYY-NNNNNN',
  startingNumber: 100001,
  includeGST: true,
  includeTDS: true,
  paymentTerms: 'NET 30',
  notesTemplate: 'Thank you for your business. Please remit payment within 30 days.',
  footerText: 'QuickCommerce Pvt Ltd | GSTIN: 29ABCDE1234F1Z5 | PAN: ABCDE1234F',
};

let MOCK_PAYMENT_TERMS: PaymentTerm[] = [
  { id: 'term-1', name: 'NET 30', creditPeriod: 30, lateFeePercentage: 2.0, lateFeeGracePeriod: 5, applicableTo: 'vendors', isDefault: true },
  { id: 'term-2', name: 'NET 60', creditPeriod: 60, lateFeePercentage: 1.5, lateFeeGracePeriod: 7, applicableTo: 'vendors', isDefault: false },
  { id: 'term-3', name: 'NET 15', creditPeriod: 15, lateFeePercentage: 3.0, lateFeeGracePeriod: 3, applicableTo: 'customers', isDefault: false },
  { id: 'term-4', name: 'Immediate Payment', creditPeriod: 0, lateFeePercentage: 0, lateFeeGracePeriod: 0, applicableTo: 'both', isDefault: false },
];

let MOCK_FINANCIAL_LIMITS: FinancialLimit[] = [
  { id: 'limit-1', name: 'Customer Transaction Limit', limitType: 'transaction', entityType: 'customer', maxAmount: 50000, currentUsage: 0, alertThreshold: 80 },
  { id: 'limit-2', name: 'Customer Daily Limit', limitType: 'daily', entityType: 'customer', maxAmount: 100000, currentUsage: 45230, resetDate: '2024-12-21T00:00:00Z', alertThreshold: 90 },
  { id: 'limit-3', name: 'Vendor Monthly Payout Limit', limitType: 'monthly', entityType: 'vendor', maxAmount: 10000000, currentUsage: 6789450, resetDate: '2025-01-01T00:00:00Z', alertThreshold: 85 },
  { id: 'limit-4', name: 'Store Daily Cash Limit', limitType: 'daily', entityType: 'store', maxAmount: 200000, currentUsage: 123450, resetDate: '2024-12-21T00:00:00Z', alertThreshold: 75 },
];

let MOCK_FINANCIAL_YEAR: FinancialYear = {
  startMonth: 4, // April
  startDay: 1,
  currentYear: 'FY 2024-25',
  lockPreviousYears: true,
};

// --- API Functions ---

export async function fetchTaxRules(): Promise<TaxRule[]> {
  await new Promise(resolve => setTimeout(resolve, 220));
  return [...MOCK_TAX_RULES];
}

export async function updateTaxRule(id: string, data: Partial<TaxRule>): Promise<TaxRule> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_TAX_RULES.findIndex(rule => rule.id === id);
  if (index === -1) throw new Error('Tax rule not found');
  MOCK_TAX_RULES[index] = { ...MOCK_TAX_RULES[index], ...data };
  return MOCK_TAX_RULES[index];
}

export async function createTaxRule(data: Omit<TaxRule, 'id'>): Promise<TaxRule> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const newRule: TaxRule = { id: `tax-${Date.now()}`, ...data };
  MOCK_TAX_RULES.push(newRule);
  return newRule;
}

export async function fetchPayoutSchedules(): Promise<PayoutSchedule[]> {
  await new Promise(resolve => setTimeout(resolve, 240));
  return [...MOCK_PAYOUT_SCHEDULES];
}

export async function updatePayoutSchedule(id: string, data: Partial<PayoutSchedule>): Promise<PayoutSchedule> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_PAYOUT_SCHEDULES.findIndex(schedule => schedule.id === id);
  if (index === -1) throw new Error('Payout schedule not found');
  MOCK_PAYOUT_SCHEDULES[index] = { ...MOCK_PAYOUT_SCHEDULES[index], ...data };
  return MOCK_PAYOUT_SCHEDULES[index];
}

export async function fetchCommissionSlabs(): Promise<CommissionSlab[]> {
  await new Promise(resolve => setTimeout(resolve, 250));
  return [...MOCK_COMMISSION_SLABS];
}

export async function updateCommissionSlab(id: string, data: Partial<CommissionSlab>): Promise<CommissionSlab> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_COMMISSION_SLABS.findIndex(slab => slab.id === id);
  if (index === -1) throw new Error('Commission slab not found');
  MOCK_COMMISSION_SLABS[index] = { ...MOCK_COMMISSION_SLABS[index], ...data };
  return MOCK_COMMISSION_SLABS[index];
}

export async function createCommissionSlab(data: Omit<CommissionSlab, 'id'>): Promise<CommissionSlab> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const newSlab: CommissionSlab = { id: `comm-${Date.now()}`, ...data };
  MOCK_COMMISSION_SLABS.push(newSlab);
  return newSlab;
}

export async function fetchReconciliationRules(): Promise<ReconciliationRule[]> {
  await new Promise(resolve => setTimeout(resolve, 230));
  return [...MOCK_RECONCILIATION_RULES];
}

export async function updateReconciliationRule(id: string, data: Partial<ReconciliationRule>): Promise<ReconciliationRule> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_RECONCILIATION_RULES.findIndex(rule => rule.id === id);
  if (index === -1) throw new Error('Reconciliation rule not found');
  MOCK_RECONCILIATION_RULES[index] = { ...MOCK_RECONCILIATION_RULES[index], ...data };
  return MOCK_RECONCILIATION_RULES[index];
}

export async function fetchRefundPolicies(): Promise<RefundPolicy[]> {
  await new Promise(resolve => setTimeout(resolve, 210));
  return [...MOCK_REFUND_POLICIES];
}

export async function updateRefundPolicy(id: string, data: Partial<RefundPolicy>): Promise<RefundPolicy> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_REFUND_POLICIES.findIndex(policy => policy.id === id);
  if (index === -1) throw new Error('Refund policy not found');
  MOCK_REFUND_POLICIES[index] = { ...MOCK_REFUND_POLICIES[index], ...data };
  return MOCK_REFUND_POLICIES[index];
}

export async function fetchInvoiceSettings(): Promise<InvoiceSettings> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return { ...MOCK_INVOICE_SETTINGS };
}

export async function updateInvoiceSettings(data: Partial<InvoiceSettings>): Promise<InvoiceSettings> {
  await new Promise(resolve => setTimeout(resolve, 400));
  MOCK_INVOICE_SETTINGS = { ...MOCK_INVOICE_SETTINGS, ...data };
  return { ...MOCK_INVOICE_SETTINGS };
}

export async function fetchPaymentTerms(): Promise<PaymentTerm[]> {
  await new Promise(resolve => setTimeout(resolve, 220));
  return [...MOCK_PAYMENT_TERMS];
}

export async function updatePaymentTerm(id: string, data: Partial<PaymentTerm>): Promise<PaymentTerm> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_PAYMENT_TERMS.findIndex(term => term.id === id);
  if (index === -1) throw new Error('Payment term not found');
  MOCK_PAYMENT_TERMS[index] = { ...MOCK_PAYMENT_TERMS[index], ...data };
  return MOCK_PAYMENT_TERMS[index];
}

export async function fetchFinancialLimits(): Promise<FinancialLimit[]> {
  await new Promise(resolve => setTimeout(resolve, 240));
  return [...MOCK_FINANCIAL_LIMITS];
}

export async function updateFinancialLimit(id: string, data: Partial<FinancialLimit>): Promise<FinancialLimit> {
  await new Promise(resolve => setTimeout(resolve, 400));
  const index = MOCK_FINANCIAL_LIMITS.findIndex(limit => limit.id === id);
  if (index === -1) throw new Error('Financial limit not found');
  MOCK_FINANCIAL_LIMITS[index] = { ...MOCK_FINANCIAL_LIMITS[index], ...data };
  return MOCK_FINANCIAL_LIMITS[index];
}

export async function fetchFinancialYear(): Promise<FinancialYear> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return { ...MOCK_FINANCIAL_YEAR };
}

export async function updateFinancialYear(data: Partial<FinancialYear>): Promise<FinancialYear> {
  await new Promise(resolve => setTimeout(resolve, 400));
  MOCK_FINANCIAL_YEAR = { ...MOCK_FINANCIAL_YEAR, ...data };
  return { ...MOCK_FINANCIAL_YEAR };
}
