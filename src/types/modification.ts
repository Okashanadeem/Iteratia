export type ImpactArea = 'clarity' | 'business' | 'technical' | 'risk' | 'style';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface Modification {
  id: string;
  title: string;
  reason: string;
  beforeSnippet: string;
  afterSnippet: string;
  impactArea: ImpactArea;
  riskLevel: RiskLevel;
}
