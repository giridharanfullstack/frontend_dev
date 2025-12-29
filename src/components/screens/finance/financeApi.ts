import { v4 as uuidv4 } from 'uuid';

export interface FinanceSummary {
  entityId: string;
  date: string;
  totalReceivedToday: number;
  totalReceivedChangePercent: number;
  pendingSettlementsAmount: number;
  pendingSettlementsGateways: number;
  vendorPayoutsAmount: number;
  vendorPayoutsStatusText: string;
  failedPaymentsRatePercent: number;
  failedPaymentsCount: number;
  failedPaymentsThresholdPercent: number;
}

export interface PaymentMethodSplitItem {
  method: string;
  label: string;
  percentage: number;
  amount: number;
  txnCount: number;
}

export interface LiveTransaction {
  id: string;
  txnId: string;
  amount: number;
  currency: string;
  methodDisplay: string;
  maskedDetails: string;
  status: "success" | "failed" | "pending";
  createdAt: string;
  gateway: string;
  orderId?: string;
  customerName?: string;
}

export interface CashFlowSnapshot {
  dateRange: { from: string; to: string };
  inflowAmount: number;
  outflowAmount: number;
  netCashFlow: number;
  breakdownByType: Array<{ type: string; amount: number }>;
}

// Mock Data Generators

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomFloat = (min: number, max: number) => Math.random() * (max - min) + min;

export const fetchFinanceSummary = async (entityId: string, date: string): Promise<FinanceSummary> => {
  await new Promise(r => setTimeout(r, 600)); // Mock delay
  return {
    entityId,
    date,
    totalReceivedToday: 142590,
    totalReceivedChangePercent: 15,
    pendingSettlementsAmount: 24800,
    pendingSettlementsGateways: 2,
    vendorPayoutsAmount: 56200,
    vendorPayoutsStatusText: "Scheduled Today",
    failedPaymentsRatePercent: 1.2,
    failedPaymentsCount: 14,
    failedPaymentsThresholdPercent: 1.0,
  };
};

export const fetchPaymentMethodSplit = async (entityId: string, date: string): Promise<PaymentMethodSplitItem[]> => {
  await new Promise(r => setTimeout(r, 500));
  return [
    { method: "cards", label: "Cards (Stripe/Adyen)", percentage: 55, amount: 78424, txnCount: 1200 },
    { method: "digital_wallets", label: "Digital Wallets", percentage: 30, amount: 42777, txnCount: 850 },
    { method: "cod", label: "Cash on Delivery", percentage: 15, amount: 21388, txnCount: 400 },
  ];
};

const METHODS = ["Visa", "Mastercard", "Apple Pay", "Google Pay", "PayPal", "COD"];
const STATUSES: ("success" | "failed" | "pending")[] = ["success", "success", "success", "success", "pending", "failed"];

export const fetchLiveTransactions = async (entityId: string, limit: number = 10, cursor?: string): Promise<LiveTransaction[]> => {
  await new Promise(r => setTimeout(r, 300));
  
  return Array.from({ length: limit }).map(() => {
    const amount = parseFloat(randomFloat(10, 500).toFixed(2));
    const method = METHODS[randomInt(0, METHODS.length - 1)];
    return {
      id: uuidv4(),
      txnId: `TXN-${randomInt(100000, 999999)}`,
      amount,
      currency: "USD",
      methodDisplay: method,
      maskedDetails: method === "COD" ? "Cash" : `•••• ${randomInt(1000, 9999)}`,
      status: STATUSES[randomInt(0, STATUSES.length - 1)],
      createdAt: new Date().toISOString(),
      gateway: method === "COD" ? "Manual" : "Stripe",
      orderId: `ORD-${randomInt(10000, 99999)}`,
      customerName: "Customer " + randomInt(1, 100),
    };
  });
};

export const fetchCashFlow = async (entityId: string, from: string, to: string): Promise<CashFlowSnapshot> => {
  await new Promise(r => setTimeout(r, 800));
  return {
    dateRange: { from, to },
    inflowAmount: 1250000,
    outflowAmount: 980000,
    netCashFlow: 270000,
    breakdownByType: [
      { type: "Sales", amount: 1200000 },
      { type: "Refunds", amount: -50000 },
      { type: "Vendor Payouts", amount: -600000 },
      { type: "OpEx", amount: -380000 },
    ]
  };
};

export const exportFinanceReport = async (payload: { entityId: string, dateRange: any, format: string, scope: string[] }) => {
  await new Promise(r => setTimeout(r, 1500));
  return "https://example.com/finance-report.pdf";
};
