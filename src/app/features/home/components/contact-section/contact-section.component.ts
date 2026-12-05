import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject, map, startWith, switchMap, timer } from 'rxjs';
import { PortfolioProfile } from '../../../../core/models/portfolio.model';

@Component({
  selector: 'app-contact-section',
  imports: [],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactSectionComponent {
  readonly profile = input.required<PortfolioProfile>();

  // RxJS Subject representing asynchronous user copy clicks over time
  private readonly copyClicks$ = new Subject<void>();

  // switchMap cancels any prior timer if the user clicks Copy again within 2.5s
  readonly copySuccess = toSignal(
    this.copyClicks$.pipe(
      switchMap(() =>
        timer(2500).pipe(
          map(() => false),
          startWith(true)
        )
      )
    ),
    { initialValue: false }
  );

  async copyEmail(): Promise<void> {
    const email = this.profile().social.email;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
      }
    } catch {
      // Clipboard API may be restricted in non-HTTPS or headless contexts
    }
    this.copyClicks$.next();
  }
}
