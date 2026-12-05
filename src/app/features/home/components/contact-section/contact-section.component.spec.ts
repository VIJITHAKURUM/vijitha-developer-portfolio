import { TestBed, fakeAsync, flushMicrotasks, tick } from '@angular/core/testing';
import { PORTFOLIO_DATA } from '../../../../core/data/portfolio.data';
import { ContactSectionComponent } from './contact-section.component';

describe('ContactSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSectionComponent]
    }).compileComponents();
  });

  it('should display email, LinkedIn, GitHub, and resume links', () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.componentRef.setInput('profile', PORTFOLIO_DATA.profile);
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('vijithavijiviji250@gmail.com');
    expect(text).toContain('LinkedIn Profile');
    expect(text).toContain('GitHub Profile');
    expect(text).toContain('View Resume (PDF)');
    expect(text).toContain('Download Resume (PDF)');
  });

  it('should show copy success via RxJS switchMap + timer and reset after 2500ms', fakeAsync(() => {
    if (navigator.clipboard) {
      spyOn(navigator.clipboard, 'writeText').and.resolveTo();
    }

    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.componentRef.setInput('profile', PORTFOLIO_DATA.profile);
    fixture.detectChanges();

    expect(fixture.componentInstance.copySuccess()).toBe(false);

    void fixture.componentInstance.copyEmail();
    flushMicrotasks();
    fixture.detectChanges();

    expect(fixture.componentInstance.copySuccess()).toBe(true);
    if (navigator.clipboard) {
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('vijithavijiviji250@gmail.com');
    }

    // Advance 1500ms, then click Copy again -> switchMap cancels prior timer!
    tick(1500);
    void fixture.componentInstance.copyEmail();
    flushMicrotasks();
    fixture.detectChanges();
    expect(fixture.componentInstance.copySuccess()).toBe(true);

    // 1000ms later (total 2500ms from first click), should STILL be true because timer restarted
    tick(1000);
    expect(fixture.componentInstance.copySuccess()).toBe(true);

    // Remaining 1500ms completes the second 2500ms timer
    tick(1500);
    expect(fixture.componentInstance.copySuccess()).toBe(false);
  }));
});
