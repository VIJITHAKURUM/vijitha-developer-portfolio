import { Injectable } from '@angular/core';
import { PORTFOLIO_DATA } from '../data/portfolio.data';
import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  KnowledgeTopic,
  PortfolioProfile,
  ProjectCaseStudy,
  SkillGroup
} from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly data = PORTFOLIO_DATA;

  getProfile(): PortfolioProfile {
    return this.data.profile;
  }

  getSkillGroups(): readonly SkillGroup[] {
    return this.data.skillGroups;
  }

  getExperiences(): readonly ExperienceItem[] {
    return this.data.experiences;
  }

  getProjects(): readonly ProjectCaseStudy[] {
    return this.data.projects;
  }

  getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
    return this.data.projects.find((project) => project.slug === slug);
  }

  getCertifications(): readonly CertificationItem[] {
    return this.data.certifications;
  }

  getEducation(): readonly EducationItem[] {
    return this.data.education;
  }

  getKnowledgeTopics(): readonly KnowledgeTopic[] {
    return this.data.knowledgeTopics;
  }
}
