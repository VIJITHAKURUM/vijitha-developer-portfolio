import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { ContactSectionComponent } from './components/contact-section/contact-section.component';
import { ExperienceSectionComponent } from './components/experience-section/experience-section.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { KnowledgeSectionComponent } from './components/knowledge-section/knowledge-section.component';
import { ProjectsSectionComponent } from './components/projects-section/projects-section.component';
import { SkillsSectionComponent } from './components/skills-section/skills-section.component';

@Component({
  selector: 'app-home',
  imports: [
    HeroSectionComponent,
    AboutSectionComponent,
    SkillsSectionComponent,
    ExperienceSectionComponent,
    ProjectsSectionComponent,
    KnowledgeSectionComponent,
    ContactSectionComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent {
  private readonly portfolioService = inject(PortfolioService);

  readonly profile = this.portfolioService.getProfile();
  readonly skillGroups = this.portfolioService.getSkillGroups();
  readonly experiences = this.portfolioService.getExperiences();
  readonly projects = this.portfolioService.getProjects();
  readonly certifications = this.portfolioService.getCertifications();
  readonly education = this.portfolioService.getEducation();
  readonly knowledgeTopics = this.portfolioService.getKnowledgeTopics();
}
