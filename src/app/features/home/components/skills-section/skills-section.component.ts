import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { SkillCategoryId, SkillGroup } from '../../../../core/models/portfolio.model';

export type SkillFilter = SkillCategoryId | 'all';

@Component({
  selector: 'app-skills-section',
  imports: [],
  templateUrl: './skills-section.component.html',
  styleUrl: './skills-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillsSectionComponent {
  readonly skillGroups = input.required<readonly SkillGroup[]>();
  readonly selectedCategory = signal<SkillFilter>('all');

  readonly filteredGroups = computed(() => {
    const active = this.selectedCategory();
    const groups = this.skillGroups();
    return active === 'all' ? groups : groups.filter((group) => group.id === active);
  });

  selectCategory(category: SkillFilter): void {
    this.selectedCategory.set(category);
  }
}
