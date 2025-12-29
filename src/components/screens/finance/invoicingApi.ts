import { v4 as uuidv4 } from 'uuid';

// --- Types ---

export type InvoiceStatus = "sent" | "pending" | "overdue" | "paid" | "draft" | "cancelled";

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  taxPercent: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  issueDate: string;
  dueDate: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  notes?: string;
  pdfUrl?: string;
  lastReminderAt?: string;
  createdAt: string;
}

export interface InvoiceSummary {
  sentCount: number;
  pendingCount: number;
  overdueCount: number;
  paidCount: number;
  periodLabel: string;
}

export interface CreateInvoicePayload {
    customerId?: string; // If selecting existing
    customerName: string;
    customerEmail: string;
    issueDate: string;
    dueDate: string;
    items: Omit<InvoiceItem, 'id'>[];
    notes?: string;
}

// --- Mock Data ---

const CUSTOMERS = [
    { id: 'c1', name: 'Acme Corp', email: 'billing@acme.com' },
    { id: 'c2', name: 'Globex Inc', email: 'accounts@globex.com' },
    { id: 'c3', name: 'Soylent Corp', email: 'finance@soylent.com' },
    { id: 'c4', name: 'Initech', email: 'peter@initech.com' },
    { id: 'c5', name: 'Umbrella Corp', email: 'wesker@umbrella.com' },
];

const STATUSES: InvoiceStatus[] = ["sent", "pending", "overdue", "paid", "draft", "cancelled"];

const generateMockInvoices = (count: number): Invoice[] => {
    const invoices: Invoice[] = [];
    for (let i = 0; i < count; i++) {
        const customer = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
        const status = STATUSES[Math.floor(Math.random() * STATUSES.length)];
        const issueDate = new Date();
        issueDate.setDate(issueDate.getDate() - Math.floor(Math.random() * 60));
        
        const dueDate = new Date(issueDate);
        dueDate.setDate(dueDate.getDate() + 30);

        // Make sure overdue logic is consistent with date for realism
        let finalStatus = status;
        if (status === 'overdue' && dueDate > new Date()) {
             finalStatus = 'pending';
        }
        if (status === 'pending' && dueDate < new Date()) {
             finalStatus = 'overdue';
        }

        const items: InvoiceItem[] = [
            {
                id: uuidv4(),
                description: 'Service Fee',
                quantity: 1,
                unitPrice: Math.floor(Math.random() * 1000) + 100,
                taxPercent: 10
            }
        ];
        
        const amount = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice * (1 + item.taxPercent/100)), 0);

        invoices.push({
            id: uuidv4(),
            invoiceNumber: `INV-2024-${1000 + i}`,
            customerId: customer.id,
            customerName: customer.name,
            customerEmail: customer.email,
            issueDate: issueDate.toISOString(),
            dueDate: dueDate.toISOString(),
            amount,
            currency: "USD",
            status: finalStatus,
            items,
            createdAt: issueDate.toISOString(),
            lastReminderAt: Math.random() > 0.8 ? new Date().toISOString() : undefined
        });
    }
    return invoices;
};

let MOCK_INVOICES = generateMockInvoices(150);

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API Functions ---

export const fetchInvoiceSummary = async (): Promise<InvoiceSummary> => {
    await delay(500);
    return {
        sentCount: MOCK_INVOICES.filter(i => i.status === 'sent').length,
        pendingCount: MOCK_INVOICES.filter(i => i.status === 'pending').length,
        overdueCount: MOCK_INVOICES.filter(i => i.status === 'overdue').length,
        paidCount: MOCK_INVOICES.filter(i => i.status === 'paid').length,
        periodLabel: 'this month'
    };
};

export const fetchInvoices = async (
    status?: InvoiceStatus, 
    search?: string
): Promise<Invoice[]> => {
    await delay(600);
    let filtered = [...MOCK_INVOICES];
    
    if (status) {
        filtered = filtered.filter(i => i.status === status);
    }
    
    if (search) {
        const lowerSearch = search.toLowerCase();
        filtered = filtered.filter(i => 
            i.invoiceNumber.toLowerCase().includes(lowerSearch) ||
            i.customerName.toLowerCase().includes(lowerSearch) ||
            i.customerEmail.toLowerCase().includes(lowerSearch)
        );
    }
    
    // Sort by date desc
    return filtered.sort((a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime());
};

export const fetchInvoiceDetails = async (id: string): Promise<Invoice | null> => {
    await delay(300);
    return MOCK_INVOICES.find(i => i.id === id) || null;
};

export const createInvoice = async (payload: CreateInvoicePayload, asDraft: boolean = false): Promise<Invoice> => {
    await delay(800);
    const newInvoice: Invoice = {
        id: uuidv4(),
        invoiceNumber: `INV-2024-${1000 + MOCK_INVOICES.length}`,
        customerId: payload.customerId || uuidv4(),
        customerName: payload.customerName,
        customerEmail: payload.customerEmail,
        issueDate: payload.issueDate,
        dueDate: payload.dueDate,
        amount: payload.items.reduce((sum, item) => sum + (item.quantity * item.unitPrice * (1 + item.taxPercent/100)), 0),
        currency: "USD",
        status: asDraft ? "draft" : "sent",
        items: payload.items.map(i => ({ ...i, id: uuidv4() })),
        notes: payload.notes,
        createdAt: new Date().toISOString()
    };
    
    MOCK_INVOICES.unshift(newInvoice);
    return newInvoice;
};

export const updateInvoiceStatus = async (id: string, status: InvoiceStatus): Promise<void> => {
    await delay(500);
    const index = MOCK_INVOICES.findIndex(i => i.id === id);
    if (index !== -1) {
        MOCK_INVOICES[index] = { ...MOCK_INVOICES[index], status };
    }
};

export const sendInvoice = async (id: string): Promise<void> => {
    await delay(1000);
    // In real app, this sends email
    await updateInvoiceStatus(id, 'sent');
};

export const sendReminder = async (id: string): Promise<void> => {
    await delay(1000);
    const index = MOCK_INVOICES.findIndex(i => i.id === id);
    if (index !== -1) {
        MOCK_INVOICES[index] = { 
            ...MOCK_INVOICES[index], 
            lastReminderAt: new Date().toISOString() 
        };
    }
};

export const markInvoicePaid = async (id: string): Promise<void> => {
    await delay(600);
    await updateInvoiceStatus(id, 'paid');
};
