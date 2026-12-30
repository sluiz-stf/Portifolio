export type Language = 'en' | 'pt';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectStage =
  | 'production'
  | 'mvp'
  | 'poc'
  | 'research'
  | 'in_progress'
  | 'completed';

export type EvidenceType =
  | 'measured'
  | 'estimated'
  | 'reported'
  | 'projected'
  | 'under_evaluation';

export type ProjectDomain =
  | 'data_engineering'
  | 'data_science_ml'
  | 'genai_agents'
  | 'architecture_cloud'
  | 'governance_sap'
  | 'leadership_business'
  | 'research_innovation';

export interface EvaluatedOption {
  name: LocalizedText;
  description: LocalizedText;
  verdict: 'chosen' | 'rejected';
  reason: LocalizedText;
}

export interface MethodologyStage {
  stage: LocalizedText;
  objective: LocalizedText;
}

export interface PublicIndicator {
  id: string;
  label: LocalizedText;
  displayText: LocalizedText;
  period?: string;
  evidenceType: EvidenceType;
  isQualitative: boolean;
  calculationMethod?: LocalizedText;
}

export interface EditorialSection {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  highlight?: boolean;
}

export interface ConceptualFlowTrack {
  nodes: LocalizedText[];
  bidirectional?: boolean;
}

export interface ConceptualFlow {
  id: string;
  label: LocalizedText;
  tracks: ConceptualFlowTrack[];
}

export interface DualFlowDiagram {
  flows: ConceptualFlow[];
}

export interface PublicProject {
  slug: string;
  title: LocalizedText;
  sector: LocalizedText;
  stage: ProjectStage;
  domain: ProjectDomain;
  featured: boolean;
  featuredOrder?: number;
  isAcademicHighlight?: boolean;
  summary: LocalizedText;
  context: LocalizedText;
  problem: LocalizedText;
  role: LocalizedText;
  myContribution?: LocalizedText;
  team: LocalizedText;
  constraints: LocalizedText;
  architecture: LocalizedText;
  diagramConcept?: string;
  diagramConceptLocalized?: LocalizedText;
  editorialSections?: EditorialSection[];
  dualFlowDiagram?: DualFlowDiagram;
  evaluatedOptions: EvaluatedOption[];
  technicalDecisions: LocalizedText[];
  implementation: LocalizedText;
  technologies: string[];
  outcomes: LocalizedText;
  measurementMethod: LocalizedText;
  limitations: LocalizedText;
  lessonsLearned: LocalizedText[];
  reusability: LocalizedText;
  methodologyStages?: MethodologyStage[];
  decisionIntelligenceNote?: LocalizedText;
  academicHighlight?: LocalizedText;
  originNote?: LocalizedText;
  evidenceNote?: LocalizedText;
  repositoryUrl?: string;
  repositoryLabel?: LocalizedText;
  relatedProjectSlug?: string;
  relatedProjectLabel?: LocalizedText;
  imageUrl?: string;
  indicators: PublicIndicator[];
  tags: string[];
}

export type DecisionCategory =
  | 'non_adoption'
  | 'architecture'
  | 'methodology'
  | 'finops';

export interface PublicEngineeringDecision {
  slug: string;
  category: DecisionCategory;
  title: LocalizedText;
  context: LocalizedText;
  problem: LocalizedText;
  constraints: LocalizedText;
  alternatives: LocalizedText[];
  evaluationCriteria: LocalizedText[];
  decision: LocalizedText;
  justification: LocalizedText;
  consequences: LocalizedText;
  learnings: LocalizedText[];
}

export type CertVendor =
  | 'Databricks'
  | 'Microsoft'
  | 'AWS'
  | 'Snowflake'
  | 'SAP (Stefanini)'
  | 'Other';
export type CredentialType = 'certification' | 'exam' | 'training';
export type CredentialValidity = 'active' | 'expired' | 'completed';

export interface PublicCertificationItem {
  id: string;
  vendor: CertVendor;
  code?: string;
  name: LocalizedText;
  credentialType: CredentialType;
  validityStatus?: CredentialValidity;
  validityPeriod?: string;
  highlighted: boolean;
  badgeUrl?: string;
  verifyUrl?: string;
}

export interface MbaCapstoneInfo {
  program: LocalizedText;
  institution: LocalizedText;
  period: string;
  summary: LocalizedText;
  officialTitle: string;
  abstractText: LocalizedText;
  year: string;
  publicUrl: string;
}

export interface ResearchSectionData {
  title: LocalizedText;
  statusBadge: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  objectives: LocalizedText[];
  motivation: LocalizedText;
  researchLines: LocalizedText[];
  decisionAlternatives: LocalizedText[];
  principle: LocalizedText;
  currentStatus: LocalizedText;
}

export interface SiteSettings {
  publicEmail: string;
  linkedinUrl: string;
  githubUrl: string;
  ragRepoUrl: string;
  resumeUrlPt: string;
  resumeUrlEn: string;
  mbaCapstone: MbaCapstoneInfo;
  research: ResearchSectionData;
}

export interface PublicCvStatus {
  en: boolean;
  pt: boolean;
}

export interface PublicPortfolioPayload {
  settings: SiteSettings;
  projects: PublicProject[];
  decisions: PublicEngineeringDecision[];
  certifications: PublicCertificationItem[];
}
