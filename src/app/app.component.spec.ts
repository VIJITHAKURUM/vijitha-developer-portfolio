import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should toggle mobile menu state via signal', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    expect(app.isMenuOpen()).toBe(false);
    app.toggleMenu();
    expect(app.isMenuOpen()).toBe(true);
    app.closeMenu();
    expect(app.isMenuOpen()).toBe(false);
  });

  it('should toggle theme between dark and light', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    const initial = app.theme();
    app.toggleTheme();
    expect(app.theme()).not.toBe(initial);
  });

  it('should render semantic header navigation, main outlet container, and footer', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('header.site-header nav a')?.textContent).toContain('Home');
    expect(compiled.querySelector('main#main-content router-outlet')).toBeTruthy();
    expect(compiled.querySelector('footer.site-footer')).toBeTruthy();
  });
});
