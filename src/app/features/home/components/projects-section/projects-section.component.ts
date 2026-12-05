import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProjectCaseStudy } from '../../../../core/models/portfolio.model';
import { ProjectCardComponent } from '../../../../shared/components/project-card/project-card.component';

@Component({
  selector: 'app-projects-section',
  imports: [ProjectCardComponent],
  templateUrl: './projects-section.component.html',
  styleUrl: './projects-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsSectionComponent {
  readonly projects = input.required<readonly ProjectCaseStudy[]>();
}
