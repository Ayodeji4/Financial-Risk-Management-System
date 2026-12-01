export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export interface RiskProfile {
  id: number;
  name: string;
  type: string;
  creditExposure: number;
  riskScore: number;
  riskLevel: RiskLevel;
}
