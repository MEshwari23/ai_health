export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: Date;
  risk_level?: "LOW" | "MODERATE" | "CRITICAL";
  confidence?: number;
  is_emergency?: boolean;
}

export interface Helpline {
  name: string;
  number: string;
  description: string;
}

export interface Hospital {
  name: string;
  type: "Private" | "Government";
  area: string;
  phone: string;
  address: string;
  lat: number;
  lng: number;
}

export interface SchemeData {
  name: string;
  description: string;
  eligibility: string;
  benefits: string;
  official_source: string;
  disclaimer?: string;
}
