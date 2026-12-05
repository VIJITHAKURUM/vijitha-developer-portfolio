import { TestBed } from '@angular/core/testing';
import { PORTFOLIO_DATA } from '../../../../core/data/portfolio.data';
import { SkillsSectionComponent } from './skills-section.component';

describe('SkillsSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsSectionComponent]
    }).compileComponents();
  });

  it('should display all skill groups initially and filter reactively via signals', () => {
    const fixture = TestBed.createComponent(SkillsSectionComponent);
    fixture.componentRef.setInput('skillGroups', PORTFOLIO_DATA.skillGroups);
    fixture.detectChanges();

    expect(fixture.componentInstance.selectedCategory()).toBe('all');
    expect(fixture.componentInstance.filteredGroups().length).toBe(
      PORTFOLIO_DATA.skillGroups.length
    );

    fixture.componentInstance.selectCategory('backend');
    fixture.detectChanges();

    expect(fixture.componentInstance.filteredGroups().length).toBe(1);
    expect(fixture.componentInstance.filteredGroups()[0].id).toBe('backend');

    const renderedHeadings = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.skill-card h3')
    ).map((el) => el.textContent?.trim());
    expect(renderedHeadings).toEqual(['Backend & Security']);
  });
});
