import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProjectDetailComponent } from './project-detail.component';

describe('ProjectDetailComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should resolve CarryEx when slug matches and update reactively when slug changes', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentRef.setInput('slug', 'carryex-freight-logistics');
    fixture.detectChanges();

    expect(fixture.componentInstance.project()?.name).toBe('CarryEx');
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'CarryEx'
    );

    // Simulate navigating directly to McLane without destroying the component
    fixture.componentRef.setInput('slug', 'mclane-modern-oms');
    fixture.detectChanges();

    expect(fixture.componentInstance.project()?.name).toBe('McLane Modernization OMS');
  });

  it('should render fallback message when slug is unknown', () => {
    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.componentRef.setInput('slug', 'unknown-slug');
    fixture.detectChanges();

    expect(fixture.componentInstance.project()).toBeUndefined();
    expect((fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent).toContain(
      'Project Not Found'
    );
  });
});
