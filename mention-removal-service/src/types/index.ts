export interface JWTPayload {
  userId: string;
  email: string;
}

export interface ScanResult {
  url: string;
  title: string;
  snippet: string;
  source: string;
}

export interface RemovalTemplate {
  type: "GDPR_REQUEST" | "CCPA_REQUEST" | "GOOGLE_DELISTING" | "DIRECT_CONTACT";
  subject: string;
  body: string;
}

export interface PlanLimits {
  scansPerMonth: number;
  mentionsTracked: number;
  autoRemoval: boolean;
}

export const PLAN_LIMITS: Record<string, PlanLimits> = {
  FREE: { scansPerMonth: 1, mentionsTracked: 10, autoRemoval: false },
  BASIC: { scansPerMonth: 10, mentionsTracked: 100, autoRemoval: false },
  PRO: { scansPerMonth: -1, mentionsTracked: -1, autoRemoval: true },
};
