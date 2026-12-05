import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { KnowledgeTopic, KnowledgeTopicId } from '../../../../core/models/portfolio.model';
import { CodeBlockComponent } from '../../../../shared/components/code-block/code-block.component';

@Component({
  selector: 'app-knowledge-section',
  imports: [CodeBlockComponent],
  templateUrl: './knowledge-section.component.html',
  styleUrl: './knowledge-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KnowledgeSectionComponent {
  readonly topics = input.required<readonly KnowledgeTopic[]>();
  readonly activeTopicId = signal<KnowledgeTopicId>('angular');

  readonly activeTopic = computed(() => {
    const list = this.topics();
    const id = this.activeTopicId();
    return list.find((topic) => topic.id === id) ?? list[0];
  });

  selectTopic(id: KnowledgeTopicId): void {
    this.activeTopicId.set(id);
  }
}
