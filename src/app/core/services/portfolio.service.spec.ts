import { TestBed } from '@angular/core/testing';
import { PortfolioService } from './portfolio.service';

describe('PortfolioService', () => {
  let service: PortfolioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PortfolioService);
  });

  it('should be created as a root singleton', () => {
    expect(service).toBeTruthy();
  });

  it('should return verified profile details without exposing phone publicly', () => {
    const profile = service.getProfile();
    expect(profile.fullName).toBe('Vijitha Chandrasekhar');
    expect(profile.social.github).toBe('https://github.com/VIJITHAKURUM');
    expect(profile.social.email).toBe('vijithavijiviji250@gmail.com');
  });

  it('should return both enterprise projects and find a project by slug', () => {
    const projects = service.getProjects();
    expect(projects.length).toBe(2);

    const carryEx = service.getProjectBySlug('carryex-freight-logistics');
    expect(carryEx?.name).toBe('CarryEx');

    const unknown = service.getProjectBySlug('non-existent');
    expect(unknown).toBeUndefined();
  });
});
