import { ApprovalHistoryEntry, DocumentStatus, DocumentType, HrDashboardSummary, Rider, RiderDocument } from "./types";

// Mock Data
const MOCK_RIDERS: Rider[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `r-${i + 1}`,
  name: `Rider ${i + 1}`,
  phone: `+1234567890${i}`,
  email: `rider${i + 1}@example.com`,
  status: i < 3 ? "onboarding" : i === 4 ? "suspended" : "active",
  onboardingStatus: i < 3 ? "docs_pending" : "approved",
  trainingStatus: i < 5 ? "in_progress" : "completed",
  appAccess: i === 4 ? "disabled" : "enabled",
  deviceAssigned: i > 5,
  contract: {
    startDate: "2023-01-01",
    endDate: "2024-01-01",
    renewalDue: i === 6,
  },
  compliance: {
    isCompliant: i !== 4 && i !== 6,
    lastAuditDate: "2023-10-15",
    policyViolationsCount: i === 4 ? 2 : 0,
    lastViolationReason: i === 4 ? "Speeding" : undefined,
  },
  suspension: i === 4 ? { isSuspended: true, reason: "Speeding", since: "2023-11-01" } : undefined,
}));

const DOC_TYPES: DocumentType[] = [
  "ID Proof",
  "Driving License",
  "Vehicle RC",
  "Insurance Policy",
  "Background Check",
];

const MOCK_DOCUMENTS: RiderDocument[] = Array.from({ length: 50 }).map((_, i) => {
  const riderIndex = i % 15;
  const statusOptions: DocumentStatus[] = ["pending", "approved", "rejected", "expired", "resubmitted"];
  const status = statusOptions[i % 5];
  
  return {
    id: `doc-${i + 1}`,
    riderId: `r-${riderIndex + 1}`,
    riderName: `Rider ${riderIndex + 1}`,
    documentType: DOC_TYPES[i % 5],
    submittedAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    expiresAt: new Date(Date.now() + (Math.random() > 0.5 ? 1 : -1) * 10000000000).toISOString(),
    status: status,
    rejectionReason: status === "rejected" ? "Image too blurry" : undefined,
    reviewer: status === "approved" || status === "rejected" ? "Admin User" : undefined,
    reviewedAt: status === "approved" || status === "rejected" ? new Date().toISOString() : undefined,
    fileUrl: "https://images.unsplash.com/photo-1562240020-ce31ccb0fa7d?q=80&w=300&auto=format&fit=crop", // Placeholder image
  };
});

const MOCK_HISTORY: ApprovalHistoryEntry[] = [];

// API Functions

export async function fetchHrSummary(): Promise<HrDashboardSummary> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    pendingVerifications: MOCK_DOCUMENTS.filter((d) => d.status === "pending").length,
    expiredDocuments: MOCK_DOCUMENTS.filter((d) => d.status === "expired").length,
    activeCompliantRiders: MOCK_RIDERS.filter((r) => r.status === "active" && r.compliance.isCompliant).length,
  };
}

export async function fetchDocuments(params: {
  status?: string;
  type?: string;
  page?: number;
  limit?: number;
}): Promise<{ data: RiderDocument[]; total: number }> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  
  let filtered = [...MOCK_DOCUMENTS];

  if (params.status && params.status !== "all") {
    filtered = filtered.filter((d) => d.status === params.status);
  }
  
  if (params.type) {
    filtered = filtered.filter((d) => d.documentType === params.type);
  }

  // Sort by submittedAt desc
  filtered.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  const page = params.page || 1;
  const limit = params.limit || 10;
  const start = (page - 1) * limit;
  const end = start + limit;

  return {
    data: filtered.slice(start, end),
    total: filtered.length,
  };
}

export async function fetchRiderDetails(riderId: string): Promise<Rider | null> {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return MOCK_RIDERS.find((r) => r.id === riderId) || null;
}

export async function approveDocument(docId: string, notes?: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const doc = MOCK_DOCUMENTS.find((d) => d.id === docId);
  if (doc) {
    doc.status = "approved";
    doc.reviewer = "Current User";
    doc.reviewedAt = new Date().toISOString();
    
    MOCK_HISTORY.unshift({
      id: `hist-${Date.now()}`,
      riderId: doc.riderId,
      riderName: doc.riderName,
      documentType: doc.documentType,
      action: "approved",
      actionBy: "Current User",
      actionAt: new Date().toISOString(),
      notes,
    });
  }
}

export async function rejectDocument(docId: string, reason: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const doc = MOCK_DOCUMENTS.find((d) => d.id === docId);
  if (doc) {
    doc.status = "rejected";
    doc.rejectionReason = reason;
    doc.reviewer = "Current User";
    doc.reviewedAt = new Date().toISOString();

    MOCK_HISTORY.unshift({
      id: `hist-${Date.now()}`,
      riderId: doc.riderId,
      riderName: doc.riderName,
      documentType: doc.documentType,
      action: "rejected",
      actionBy: "Current User",
      actionAt: new Date().toISOString(),
      notes: reason,
    });
  }
}

export async function markDocumentResubmitted(docId: string): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const doc = MOCK_DOCUMENTS.find((d) => d.id === docId);
  if (doc) {
    doc.status = "resubmitted";
    doc.submittedAt = new Date().toISOString(); // Update submission time
  }
}

export async function onboardRider(data: Partial<Rider>): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const newRider: Rider = {
    id: `r-${MOCK_RIDERS.length + 1}`,
    name: data.name || "New Rider",
    phone: data.phone || "",
    email: data.email || "",
    status: "onboarding",
    onboardingStatus: "invited",
    trainingStatus: "not_started",
    appAccess: "disabled",
    deviceAssigned: false,
    contract: {
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 31536000000).toISOString(),
      renewalDue: false,
    },
    compliance: {
      isCompliant: true,
      lastAuditDate: new Date().toISOString(),
      policyViolationsCount: 0,
    },
    ...data,
  } as Rider;
  
  MOCK_RIDERS.push(newRider);
}

export async function fetchAllRiders(): Promise<Rider[]> {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [...MOCK_RIDERS];
}

export async function updateRiderAccess(riderId: string, access: "enabled" | "disabled"): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const rider = MOCK_RIDERS.find(r => r.id === riderId);
  if (rider) {
    rider.appAccess = access;
  }
}
