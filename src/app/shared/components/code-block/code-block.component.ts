import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject, map, startWith, switchMap, timer } from 'rxjs';

@Component({
  selector: 'app-code-block',
  imports: [],
  templateUrl: './code-block.component.html',
  styleUrl: './code-block.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CodeBlockComponent {
  readonly title = input.required<string>();
  readonly language = input.required<string>();
  readonly code = input.required<string>();

  private readonly copyEvents$ = new Subject<void>();

  readonly copied = toSignal(
    this.copyEvents$.pipe(
      switchMap(() =>
        timer(2000).pipe(
          map(() => false),
          startWith(true)
        )
      )
    ),
    { initialValue: false }
  );

  async copyCode(): Promise<void> {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(this.code());
      }
    } catch {
      // Clipboard API may be blocked in non-HTTPS or headless environments
    }
    this.copyEvents$.next();
  }
}
