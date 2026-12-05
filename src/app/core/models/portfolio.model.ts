export interface SocialLinks {
  readonly email: string;
  readonly linkedin: string;
  readonly github: string;
  readonly resumePath: string;
}

export interface PortfolioProfile {
  readonly fullName: string;
  readonly firstName: string;
  readonly title: string;
  readonly totalExperience: string;
  readonly availability: string;
  readonly location: string;
  readonly preferredLocations: readonly string[];
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly social: SocialLinks;
}

export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'cloud-devops'
  | 'testing'
  | 'tools';

export interface SkillGroup {
  readonly id: SkillCategoryId;
  readonly label: string;
  readonly items: readonly string[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly responsibilities: readonly string[];
}

export interface ProjectCaseStudy {
  readonly slug: string;
  readonly name: string;
  readonly subtitle: string;
  readonly domain: string;
  readonly techStack: readonly string[];
  readonly summary: string;
  readonly highlights: readonly string[];
}

export interface CertificationItem {
  readonly name: string;
  readonly issuer?: string;
}

export interface EducationItem {
  readonly degree: string;
  readonly field: string;
  readonly institution: string;
  readonly year: string;
}

export type KnowledgeTopicId =
  | 'angular'
  | 'rxjs'
  | 'javascript'
  | 'java'
  | 'rest-api'
  | 'auth';

export interface KnowledgeTopic {
  readonly id: KnowledgeTopicId;
  readonly label: string;
  readonly title: string;
  readonly summary: string;
  readonly keyPoints: readonly string[];
  readonly language: string;
  readonly codeTitle: string;
  readonly code: string;
}

export interface PortfolioData {
  readonly profile: PortfolioProfile;
  readonly skillGroups: readonly SkillGroup[];
  readonly experiences: readonly ExperienceItem[];
  readonly projects: readonly ProjectCaseStudy[];
  readonly certifications: readonly CertificationItem[];
  readonly education: readonly EducationItem[];
  readonly knowledgeTopics: readonly KnowledgeTopic[];
}
