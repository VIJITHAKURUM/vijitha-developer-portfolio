import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  CertificationItem,
  EducationItem,
  PortfolioProfile
} from '../../../../core/models/portfolio.model';

@Component({
  selector: 'app-about-section',
  imports: [],
  templateUrl: './about-section.component.html',
  styleUrl: './about-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AboutSectionComponent {
  readonly profile = input.required<PortfolioProfile>();
  readonly certifications = input.required<readonly CertificationItem[]>();
  readonly education = input.required<readonly EducationItem[]>();
}
