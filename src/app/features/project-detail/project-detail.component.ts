import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectDetailComponent {
  private readonly portfolioService = inject(PortfolioService);

  // Bound automatically by Angular Router via withComponentInputBinding()
  readonly slug = input<string>();

  readonly project = computed(() => {
    const currentSlug = this.slug();
    return currentSlug ? this.portfolioService.getProjectBySlug(currentSlug) : undefined;
  });

  readonly otherProjects = computed(() => {
    const currentSlug = this.slug();
    return this.portfolioService.getProjects().filter((item) => item.slug !== currentSlug);
  });
}
