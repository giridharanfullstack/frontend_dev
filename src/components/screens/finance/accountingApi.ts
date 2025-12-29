import { v4 as uuidv4 } from 'uuid';

export interface LedgerSummary {
  generalLedgerBalance: number;
  receivablesBalance: number;
  payablesBalance: number;
  asOfDate: string;
}

export interface LedgerEntry {
  id: string;
  date: string;
  reference: string;
  description: string;
  accountCode: string;
  accountName: string;
  debit: number;
  credit: number;
  journalId: string;
  sourceModule: "payments" | "vendor" | "refunds" | "manual" | string;
  createdAt: string;
  createdBy: string;
}

export interface JournalEntryLine {
  accountCode: string;
  accountName?: string; // Optional for input, populated by backend
  debit: number;
  credit: number;
  description?: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  reference: string;
  memo?: string;
  lines: JournalEntryLine[];
  status: "draft" | "posted";
  createdBy: string;
  createdAt: string;
}

export interface AccountOption {
    code: string;
    name: string;
    type: "asset" | "liability" | "equity" | "revenue" | "expense";
}

// --- Mock Data ---

const MOCK_SUMMARY: LedgerSummary = {
  generalLedgerBalance: 1245000,
  receivablesBalance: 85400,
  payablesBalance: 42100,
  asOfDate: new Date().toISOString()
};

const MOCK_ACCOUNTS: AccountOption[] = [
    { code: "1010", name: "Cash / Bank", type: "asset" },
    { code: "1100", name: "Accounts Receivable", type: "asset" },
    { code: "1200", name: "Inventory Asset", type: "asset" },
    { code: "2000", name: "Accounts Payable", type: "liability" },
    { code: "2100", name: "Accrued Expenses", type: "liability" },
    { code: "4000", name: "Sales Revenue", type: "revenue" },
    { code: "5000", name: "Cost of Goods Sold", type: "expense" },
    { code: "6100", name: "Rent Expense", type: "expense" },
    { code: "6200", name: "Utilities Expense", type: "expense" },
    { code: "6300", name: "Marketing Expense", type: "expense" }
];

let MOCK_ENTRIES: LedgerEntry[] = [
  {
    id: "le_001",
    date: "2024-10-15",
    reference: "JE-2024-882",
    description: "Vendor Payment - Fresh Farms",
    accountCode: "2000",
    accountName: "Accounts Payable",
    debit: 15400,
    credit: 0,
    journalId: "je_882",
    sourceModule: "vendor",
    createdAt: "2024-10-15T10:00:00Z",
    createdBy: "System"
  },
  {
    id: "le_002",
    date: "2024-10-15",
    reference: "JE-2024-882",
    description: "Vendor Payment - Fresh Farms",
    accountCode: "1010",
    accountName: "Cash / Bank",
    debit: 0,
    credit: 15400,
    journalId: "je_882",
    sourceModule: "vendor",
    createdAt: "2024-10-15T10:00:00Z",
    createdBy: "System"
  },
  {
    id: "le_003",
    date: "2024-10-14",
    reference: "INV-2024-1001",
    description: "Daily Sales Revenue",
    accountCode: "1010",
    accountName: "Cash / Bank",
    debit: 12500,
    credit: 0,
    journalId: "je_1001",
    sourceModule: "payments",
    createdAt: "2024-10-14T18:00:00Z",
    createdBy: "System"
  },
  {
    id: "le_004",
    date: "2024-10-14",
    reference: "INV-2024-1001",
    description: "Daily Sales Revenue",
    accountCode: "4000",
    accountName: "Sales Revenue",
    debit: 0,
    credit: 12500,
    journalId: "je_1001",
    sourceModule: "payments",
    createdAt: "2024-10-14T18:00:00Z",
    createdBy: "System"
  },
  {
    id: "le_005",
    date: "2024-10-12",
    reference: "ADJ-2024-005",
    description: "Inventory Shrinkage Adjustment",
    accountCode: "5000",
    accountName: "Cost of Goods Sold",
    debit: 450,
    credit: 0,
    journalId: "je_adj_005",
    sourceModule: "manual",
    createdAt: "2024-10-12T09:30:00Z",
    createdBy: "j.smith@company.com"
  },
  {
    id: "le_006",
    date: "2024-10-12",
    reference: "ADJ-2024-005",
    description: "Inventory Shrinkage Adjustment",
    accountCode: "1200",
    accountName: "Inventory Asset",
    debit: 0,
    credit: 450,
    journalId: "je_adj_005",
    sourceModule: "manual",
    createdAt: "2024-10-12T09:30:00Z",
    createdBy: "j.smith@company.com"
  }
];

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API Functions ---

export const fetchAccountingSummary = async (): Promise<LedgerSummary> => {
  await delay(400);
  return MOCK_SUMMARY;
};

export const fetchLedgerEntries = async (): Promise<LedgerEntry[]> => {
  await delay(500);
  return MOCK_ENTRIES;
};

export const fetchAccounts = async (): Promise<AccountOption[]> => {
    await delay(300);
    return MOCK_ACCOUNTS;
};

export const createJournalEntry = async (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'status'>): Promise<JournalEntry> => {
    await delay(800);
    const newId = uuidv4();
    const timestamp = new Date().toISOString();
    
    const newJournal: JournalEntry = {
        ...entry,
        id: newId,
        createdAt: timestamp,
        status: "posted"
    };

    // Create ledger entries from lines
    const newLedgerEntries: LedgerEntry[] = entry.lines.map(line => ({
        id: uuidv4(),
        date: entry.date,
        reference: entry.reference,
        description: line.description || entry.memo || "Journal Entry",
        accountCode: line.accountCode,
        accountName: MOCK_ACCOUNTS.find(a => a.code === line.accountCode)?.name || "Unknown Account",
        debit: line.debit,
        credit: line.credit,
        journalId: newId,
        sourceModule: "manual",
        createdAt: timestamp,
        createdBy: entry.createdBy
    }));

    // Prepend to mock data
    MOCK_ENTRIES = [...newLedgerEntries, ...MOCK_ENTRIES];
    
    // Update summary roughly
    const totalDebits = entry.lines.reduce((sum, line) => sum + line.debit, 0);
    // Logic to update balances would be complex, ignoring for mock visualization

    return newJournal;
};

export const fetchJournalDetails = async (journalId: string): Promise<JournalEntry | null> => {
    await delay(400);
    // Reconstruct journal from ledger entries
    const entries = MOCK_ENTRIES.filter(e => e.journalId === journalId);
    if (entries.length === 0) return null;

    const first = entries[0];
    return {
        id: journalId,
        date: first.date,
        reference: first.reference,
        memo: first.description,
        status: "posted",
        createdAt: first.createdAt,
        createdBy: first.createdBy,
        lines: entries.map(e => ({
            accountCode: e.accountCode,
            accountName: e.accountName,
            debit: e.debit,
            credit: e.credit,
            description: e.description
        }))
    };
};
