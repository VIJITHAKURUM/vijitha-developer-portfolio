import { PortfolioData } from '../models/portfolio.model';

export const PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: 'Vijitha Chandrasekhar',
    firstName: 'Vijitha',
    title: 'Lead Software Engineer',
    totalExperience: '5 Years 3 Months',
    availability: 'Immediate Joiner',
    location: 'Chittoor, Andhra Pradesh, India',
    preferredLocations: ['Chennai', 'Bangalore', 'Hyderabad'],
    summary:
      'Lead Software Engineer with 5+ years of experience developing enterprise web applications using Angular, TypeScript, Java, Spring Boot, and REST APIs. Strong expertise in Angular (7–19), NgRx, RxJS, Kendo UI, Angular Material, and enterprise UI architecture, with hands-on experience developing and integrating Java/Spring Boot backend services.',
    highlights: [
      'Frontend-first engineering across Angular (7–19), TypeScript, JavaScript, RxJS, and NgRx',
      'Enterprise UI component architecture using Angular Material, Kendo UI, SCSS, and Tailwind CSS',
      'Backend integration and REST API development with Java 8+, Spring Boot, Jakarta EE, and Spring Security',
      'Secured application access using JWT, OAuth 2.0, and Keycloak authentication workflows',
      'Led development activities for CarryEx, including technical discussions, code reviews, and cross-functional delivery'
    ],
    social: {
      email: 'vijithavijiviji250@gmail.com',
      linkedin: 'https://www.linkedin.com/in/vijitha-kurum',
      github: 'https://github.com/VIJITHAKURUM',
      resumePath: 'resume/Vijitha_Chandrasekhar_Resume.pdf'
    }
  },

  skillGroups: [
    {
      id: 'frontend',
      label: 'Frontend & State Management',
      items: [
        'Angular (7–19)',
        'TypeScript',
        'JavaScript',
        'RxJS',
        'NgRx',
        'Angular Material',
        'Kendo UI',
        'HTML5',
        'CSS3',
        'SCSS',
        'Tailwind CSS'
      ]
    },
    {
      id: 'backend',
      label: 'Backend & Security',
      items: [
        'Java 8+',
        'Spring Boot',
        'Jakarta EE',
        'REST APIs',
        'Spring Security',
        'JWT',
        'OAuth 2.0',
        'Keycloak'
      ]
    },
    {
      id: 'database',
      label: 'Databases',
      items: ['PostgreSQL', 'Oracle SQL (Basic Querying)']
    },
    {
      id: 'cloud-devops',
      label: 'Cloud & DevOps Exposure',
      items: ['Docker', 'Kubernetes', 'AWS / Azure (Project Exposure)', 'CI/CD (Basic)']
    },
    {
      id: 'testing',
      label: 'Testing',
      items: ['Jasmine', 'Karma', 'JUnit (Basic)']
    },
    {
      id: 'tools',
      label: 'Engineering Tools',
      items: ['Git', 'GitHub', 'Postman', 'Jira', 'SonarQube', 'GitHub Copilot', 'ChatGPT']
    }
  ],

  experiences: [
    {
      id: 'bonbloc-lead',
      role: 'Lead Software Engineer',
      company: 'BONbLOC Technologies Private Limited',
      location: 'Chennai',
      period: 'Apr 2026 – Sep 2026',
      responsibilities: [
        'Led development activities for the CarryEx Freight & Logistics Management Platform using Angular, TypeScript, Spring Boot, REST APIs, and PostgreSQL.',
        'Drove technical discussions, sprint planning, code reviews, feature delivery, and technical problem solving.',
        'Coordinated with developers, QA teams, product owners, and business stakeholders to deliver business-critical features.',
        'Mentored team members and promoted reusable components, coding standards, and engineering best practices.',
        'Supported production stability, issue analysis, debugging, and continuous platform improvements.'
      ]
    },
    {
      id: 'bonbloc-senior',
      role: 'Senior Software Engineer',
      company: 'BONbLOC Technologies Private Limited',
      location: 'Chennai',
      period: 'Jun 2021 – Mar 2026',
      responsibilities: [
        'Developed and maintained enterprise-scale Angular applications supporting logistics and order management domains.',
        'Built reusable UI modules using Angular, TypeScript, NgRx, RxJS, Kendo UI, Angular Material, and Tailwind CSS.',
        'Developed and integrated REST APIs using Java and Jakarta EE / Spring-based backend services.',
        'Implemented services, guards, interceptors, state management, and API integrations for enterprise workflows.',
        'Participated in code reviews, Agile ceremonies, mentoring activities, production support, and issue resolution.'
      ]
    }
  ],

  projects: [
    {
      slug: 'carryex-freight-logistics',
      name: 'CarryEx',
      subtitle: 'Freight & Logistics Management Platform',
      domain: 'Logistics & Supply Chain',
      techStack: [
        'Angular 19',
        'TypeScript',
        'NgRx',
        'Kendo UI',
        'Tailwind CSS',
        'Spring Boot',
        'REST APIs',
        'PostgreSQL',
        'Keycloak'
      ],
      summary:
        'Enterprise logistics workflow platform supporting shippers, transporters, and drivers across freight operations.',
      highlights: [
        'Built workflow modules for freight requests, transporter allocation, trip lifecycle management, auctions, cancellations, incidents, and escalations.',
        'Developed and integrated Spring Boot REST APIs supporting freight and transportation workflows with PostgreSQL.',
        'Implemented reusable Angular components and NgRx state management for complex workflow-driven applications.',
        'Worked with Keycloak-based authentication and authorization for secured application access.',
        'Supported production issues, feature enhancements, debugging, and platform performance improvements.'
      ]
    },
    {
      slug: 'mclane-modern-oms',
      name: 'McLane Modernization OMS',
      subtitle: 'Order Management System',
      domain: 'Enterprise Order Management',
      techStack: [
        'Angular 17',
        'TypeScript',
        'NgRx',
        'Kendo UI',
        'Angular Material',
        'Java',
        'Jakarta EE',
        'Oracle SQL',
        'Keycloak'
      ],
      summary:
        'Modernized enterprise Order Management System covering end-to-end order, inventory, pricing, accounting, and operational workflows.',
      highlights: [
        'Developed and enhanced OMS modules including Orders, Inventory, Accounting, Pricing, Loads, Reports, Capacity Planning, Delivery Invoices, and Customer Management.',
        'Built responsive dashboards and data-driven UI components using Angular, NgRx, Kendo UI, and Angular Material.',
        'Integrated REST APIs supporting order processing, inventory management, pricing, and operational workflows.',
        'Contributed to Angular upgrades, shared components, services, guards, interceptors, and enterprise UI architecture.',
        'Worked with Java / Jakarta EE backend services, Oracle SQL, and Keycloak-secured access flows.'
      ]
    }
  ],

  certifications: [
    { name: 'Certified Angular 8 Developer', issuer: 'Vskills (2021)' },
    { name: 'Oracle APEX Cloud Developer Professional (1Z0-760)', issuer: 'Oracle' },
    { name: 'Oracle AI Vector Search', issuer: 'Oracle' },
    { name: 'Oracle Database SQL Certified Associate (1Z0-071)', issuer: 'Oracle' },
    { name: 'Oracle Cloud Infrastructure Foundations Associate', issuer: 'Oracle' }
  ],

  education: [
    {
      degree: 'B.Tech',
      field: 'Electrical and Electronics Engineering',
      institution: 'Y.S.R Engineering College of Yogi Vemana University, Andhra Pradesh',
      year: '2020'
    }
  ],

  knowledgeTopics: [
    {
      id: 'angular',
      label: 'Angular',
      title: 'Standalone Architecture, Signals & OnPush',
      summary:
        'Modern Angular 19 combines standalone components, ChangeDetectionStrategy.OnPush, and Signals to keep DOM checks minimal and predictable.',
      keyPoints: [
        'Signal inputs (input.required) enforce strict compile-time bindings without lifecycle boilerplate.',
        'computed() memoizes derived state and prevents unnecessary recalculations.',
        '@defer splits heavy UI blocks into lazy chunks loaded on viewport or interaction.'
      ],
      language: 'TypeScript',
      codeTitle: 'order-summary.component.ts',
      code: `@Component({
  selector: 'app-order-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<p>Total: {{ total() | currency }}</p>\`
})
export class OrderSummaryComponent {
  readonly items = input.required<readonly { price: number; qty: number }[]>();
  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.qty, 0)
  );
}`
    },
    {
      id: 'rxjs',
      label: 'RxJS',
      title: 'Cancellable Search & Higher-Order Mapping',
      summary:
        'Choosing the right flattening operator prevents race conditions, duplicate submissions, and memory leaks in async workflows.',
      keyPoints: [
        'switchMap cancels stale in-flight HTTP requests (ideal for typeahead search).',
        'exhaustMap ignores repeated clicks while a submit call is still running.',
        'takeUntilDestroyed() automatically unsubscribes when a component unmounts.'
      ],
      language: 'TypeScript',
      codeTitle: 'search-stream.ts',
      code: `this.searchControl.valueChanges.pipe(
  debounceTime(300),
  map((term) => term.trim()),
  distinctUntilChanged(),
  switchMap((term) => this.api.searchShipments(term)),
  takeUntilDestroyed()
).subscribe((results) => this.shipments.set(results));`
    },
    {
      id: 'javascript',
      label: 'JavaScript',
      title: 'Immutable Data Transformations & Closures',
      summary:
        'Clean functional array transformations and lexical closures form the backbone of predictable NgRx reducers and utility helpers.',
      keyPoints: [
        'Prefer pure array/object updates over in-place mutation to preserve reference checks.',
        'Reduce and Map lookups turn nested O(n^2) loops into linear O(n) aggregation.',
        'Debounce utilities protect UI handlers from rapid-fire event floods.'
      ],
      language: 'JavaScript',
      codeTitle: 'group-orders-by-status.js',
      code: `function groupTotalsByStatus(orders) {
  return orders.reduce((acc, order) => {
    const prev = acc[order.status] ?? 0;
    return { ...acc, [order.status]: prev + order.amount };
  }, {});
}`
    },
    {
      id: 'java',
      label: 'Java',
      title: 'Spring Boot REST Endpoint & Service Layering',
      summary:
        'Clean separation between Controller, Service, and DTO records keeps backend APIs maintainable and aligned with frontend contracts.',
      keyPoints: [
        'Constructor injection ensures immutable dependencies and straightforward unit testing.',
        'Java records model concise, immutable API request/response payloads.',
        'Explicit HTTP status codes (ResponseEntity) give Angular clients predictable error handling.'
      ],
      language: 'Java',
      codeTitle: 'ShipmentController.java',
      code: `@RestController
@RequestMapping("/api/v1/shipments")
public class ShipmentController {
  private final ShipmentService shipmentService;

  public ShipmentController(ShipmentService shipmentService) {
    this.shipmentService = shipmentService;
  }

  @GetMapping("/{id}")
  public ResponseEntity<ShipmentDto> getById(@PathVariable Long id) {
    return ResponseEntity.ok(shipmentService.findById(id));
  }
}`
    },
    {
      id: 'rest-api',
      label: 'REST APIs',
      title: 'Functional HTTP Interceptors & Error Handling',
      summary:
        'Angular functional interceptors (HttpInterceptorFn) centralize headers, correlation IDs, and error normalization in one composable pipeline.',
      keyPoints: [
        'HttpRequest and HttpHeaders are immutable; always use req.clone() when adding headers.',
        'Typed HttpClient methods (<ShipmentDto>) catch API contract mismatches at compile time.',
        'Centralized catchError maps HTTP 4xx/5xx responses into user-friendly UI messages.'
      ],
      language: 'TypeScript',
      codeTitle: 'correlation.interceptor.ts',
      code: `export const correlationInterceptor: HttpInterceptorFn = (req, next) => {
  const tracedReq = req.clone({
    setHeaders: { 'X-Correlation-ID': crypto.randomUUID() }
  });
  return next(tracedReq).pipe(
    catchError((err: HttpErrorResponse) => throwError(() => err))
  );
};`
    },
    {
      id: 'auth',
      label: 'Authentication',
      title: 'JWT, OAuth 2.0 / Keycloak & Route Guards',
      summary:
        'Enterprise apps combine functional route guards on the client with JWT Bearer verification and role checks on the backend.',
      keyPoints: [
        'Use functional CanActivateFn guards to redirect unauthenticated users cleanly.',
        'Handle concurrent 401 responses with a shared refresh queue to avoid duplicate token calls.',
        'Frontend guards improve UX, while backend Spring Security / Keycloak enforces true security.'
      ],
      language: 'TypeScript',
      codeTitle: 'auth.guard.ts',
      code: `export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    return auth.hasAnyRole(allowedRoles)
      ? true
      : router.createUrlTree(['/unauthorized']);
  };
};`
    }
  ]
};
