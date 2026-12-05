import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ExperienceItem } from '../../../../core/models/portfolio.model';

@Component({
  selector: 'app-experience-section',
  imports: [],
  templateUrl: './experience-section.component.html',
  styleUrl: './experience-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienceSectionComponent {
  readonly experiences = input.required<readonly ExperienceItem[]>();
}
