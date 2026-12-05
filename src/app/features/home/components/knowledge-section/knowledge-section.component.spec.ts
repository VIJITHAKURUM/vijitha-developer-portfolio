import { TestBed } from '@angular/core/testing';
import { PORTFOLIO_DATA } from '../../../../core/data/portfolio.data';
import { KnowledgeSectionComponent } from './knowledge-section.component';

describe('KnowledgeSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KnowledgeSectionComponent]
    }).compileComponents();
  });

  it('should default to Angular topic and switch reactively when another tab is selected', () => {
    const fixture = TestBed.createComponent(KnowledgeSectionComponent);
    fixture.componentRef.setInput('topics', PORTFOLIO_DATA.knowledgeTopics);
    fixture.detectChanges();

    expect(fixture.componentInstance.activeTopic().id).toBe('angular');
    expect((fixture.nativeElement as HTMLElement).querySelector('h3')?.textContent).toContain(
      'Standalone Architecture'
    );

    fixture.componentInstance.selectTopic('auth');
    fixture.detectChanges();

    expect(fixture.componentInstance.activeTopic().id).toBe('auth');
    expect((fixture.nativeElement as HTMLElement).querySelector('h3')?.textContent).toContain(
      'JWT, OAuth 2.0 / Keycloak'
    );
  });
});
