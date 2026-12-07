import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommandPaletteService } from '../../core/command-palette.service';
import { BackgroundMotionService } from '../../core/background-motion.service';
import { ConsentService } from '../../core/consent.service';
import { DONATION_URL, LICENSE_NAME, SOURCE_URL } from '../../core/site.config';
import { ThemeService } from '../../core/theme.service';
import { ToolService } from '../../core/tool.service';
import { CommandPaletteComponent } from '../../shared/components/command-palette/command-palette.component';
import { IconComponent } from '../../shared/components/icon/icon.component';
import { BackgroundComponent } from '../../shared/components/background/background.component';
import { ToastContainerComponent } from '../../shared/components/toast/toast-container.component';

@Component({
  selector: 'app-main-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IconComponent,
    CommandPaletteComponent,
    ToastContainerComponent,
    BackgroundComponent,
  ],
  template: `
    <a
      href="#main"
      class="sr-only-focusable absolute top-2 left-2 z-[70] rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-fg"
    >
      Skip to content
    </a>

    <app-background />
    <app-command-palette />
    <app-toast-container />

    <div class="flex min-h-screen flex-col text-fg">
      <header class="studio-header sticky top-0 z-40 border-b border-line">
        <div class="mx-auto flex h-16 max-w-7xl items-center gap-2 px-4 sm:gap-3 sm:px-6">
          <a routerLink="/" class="flex shrink-0 items-center gap-2" aria-label="OnDevice Tools home">
            <span
              class="brand-mark"
            >
              <app-icon name="bolt" class="h-4.5 w-4.5" />
            </span>
            <span class="brand-wordmark max-[359px]:hidden">
              OnDevice<small>TOOLS FOR EVERY DAY</small>
            </span>
          </a>

          <nav class="studio-nav ml-4 hidden items-center gap-1 md:flex" aria-label="Main">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                routerLinkActive="text-fg bg-surface-strong"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                ariaCurrentWhenActive="page"
                class="rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted transition-colors hover:text-fg"
              >
                {{ link.label }}
              </a>
            }
          </nav>

          <div class="ml-auto flex items-center gap-0.5 sm:gap-2">
            <button
              type="button"
              class="hidden items-center gap-2 rounded-lg border border-line bg-bg-subtle px-3 py-1.5 text-sm text-faint transition-colors hover:border-line-strong hover:text-fg whitespace-nowrap xl:flex"
              (click)="palette.open()"
            >
              <app-icon name="search" class="h-4 w-4" />
              <span>Search tools</span>
              <kbd class="kbd ml-3">Ctrl K</kbd>
            </button>

            <button
              type="button"
              class="btn btn-ghost h-8 w-8 !p-0 sm:h-9 sm:w-9 xl:hidden"
              (click)="palette.open()"
              aria-label="Search tools"
            >
              <app-icon name="search" class="h-4.5 w-4.5" />
            </button>

<a
              [href]="donationUrl"
              target="_blank"
              rel="noopener nofollow"
              class="header-coffee hidden items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors xl:inline-flex"
            >
              <app-icon name="coffee" class="h-4 w-4" />
              Buy me a coffee
            </a>

            <a
              [href]="donationUrl"
              target="_blank"
              rel="noopener nofollow"
              class="header-coffee flex h-8 w-8 items-center justify-center rounded-lg transition-colors sm:h-9 sm:w-9 xl:hidden"
              aria-label="Buy me a coffee"
            >
              <app-icon name="coffee" class="h-4.5 w-4.5" />
            </a>

            <button
              type="button"
              class="btn btn-ghost h-8 w-8 !p-0 sm:h-9 sm:w-9"
              (click)="theme.toggle()"
              [attr.aria-label]="theme.isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
            >
              <app-icon [name]="theme.isDark() ? 'sun' : 'moon'" class="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              class="btn btn-ghost h-8 w-8 !p-0 sm:h-9 sm:w-9"
              (click)="motion.toggle()"
              [attr.aria-label]="motion.paused() ? 'Play background animation' : 'Pause background animation'"
              [attr.title]="motion.paused() ? 'Play background animation' : 'Pause background animation'"
            >
              <app-icon [name]="motion.paused() ? 'play' : 'pause'" class="h-4.5 w-4.5" />
            </button>

            <button
              type="button"
              class="btn btn-ghost h-8 w-8 !p-0 sm:h-9 sm:w-9 md:hidden"
              (click)="mobileOpen.set(!mobileOpen())"
              [attr.aria-expanded]="mobileOpen()"
              aria-label="Toggle navigation menu"
            >
              <app-icon [name]="mobileOpen() ? 'x' : 'menu'" class="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        @if (mobileOpen()) {
          <nav class="border-t border-line px-4 py-3 md:hidden" aria-label="Mobile">
            @for (link of navLinks; track link.path) {
              <a
                [routerLink]="link.path"
                (click)="mobileOpen.set(false)"
                class="block rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-strong hover:text-fg"
              >
                {{ link.label }}
              </a>
            }
            <a
              [href]="donationUrl"
              target="_blank"
              rel="noopener nofollow"
              (click)="mobileOpen.set(false)"
              class="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-amber-700 hover:bg-surface-strong dark:text-amber-400"
            >
              <app-icon name="coffee" class="h-4 w-4" />
              Buy me a coffee
            </a>
          </nav>
        }
      </header>

      <main id="main" class="flex-1">
        <router-outlet />
      </main>

      <footer class="studio-footer mt-16 border-t border-line">
        <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div class="grid gap-10 md:grid-cols-[1.5fr_2fr]">
            <div>
              <a routerLink="/" class="flex items-center gap-2">
                <span class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-brand-fg">
                  <app-icon name="bolt" class="h-4.5 w-4.5" />
                </span>
                <span class="text-lg font-bold tracking-tight">
                  OnDevice <span class="text-brand">Tools</span>
                </span>
              </a>
              <p class="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                {{ toolCount }} free utilities that run entirely in your browser. No sign-up, no
                uploads or subscriptions — tool processing stays on your device.
              </p>
            </div>

            <div class="grid grid-cols-2 gap-6 sm:grid-cols-3">
              @for (group of footerGroups(); track group.title) {
                <div>
                  <p class="mb-3 text-xs font-semibold tracking-wider text-faint uppercase">
                    {{ group.title }}
                  </p>
                  <ul class="space-y-1">
                    @for (item of group.items; track item.path) {
                      <li>
                        @if (item.external) {
                          <a
                            [href]="item.path"
                            target="_blank"
                            rel="noopener nofollow"
                            class="inline-block py-1 text-sm text-muted transition-colors hover:text-fg"
                            >{{ item.label }}</a
                          >
                        } @else {
                          <a
                            [routerLink]="item.path"
                            class="inline-block py-1 text-sm text-muted transition-colors hover:text-fg"
                            >{{ item.label }}</a
                          >
                        }
                      </li>
                    }
                  </ul>
                </div>
              }
            </div>
          </div>

          <div
            class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-sm text-faint sm:flex-row"
          >
            <p>
              © {{ year }} OnDevice Tools — free forever, no account required.
              <a
                [href]="sourceUrl"
                target="_blank"
                rel="noopener"
                class="underline transition-colors hover:text-fg"
                >Open source ({{ licenseName }})</a
              >.
              @if (consent.canManage()) {
                <button
                  type="button"
                  class="underline transition-colors hover:text-fg"
                  (click)="consent.openPrivacyChoices()"
                >
                  Your privacy choices
                </button>
              } @else {
                <a routerLink="/privacy" fragment="privacy-choices" class="underline transition-colors hover:text-fg">Your privacy choices</a>
              }
              ·
              <a
                href="https://office-utilities.org/"
                target="_blank"
                rel="noopener"
                class="underline transition-colors hover:text-fg"
                >Sister site: Office Utilities</a
              >
            </p>
            <p class="flex items-center gap-1.5">
              <app-icon name="lock" class="h-3.5 w-3.5" />
              100% client-side processing
            </p>
          </div>
        </div>
      </footer>
    </div>
  `,
})
export class MainLayoutComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly motion = inject(BackgroundMotionService);
  protected readonly consent = inject(ConsentService);
  protected readonly palette = inject(CommandPaletteService);
  private readonly toolService = inject(ToolService);

  protected readonly donationUrl = DONATION_URL;
  protected readonly sourceUrl = SOURCE_URL;
  protected readonly licenseName = LICENSE_NAME;
  protected readonly mobileOpen = signal(false);
  protected readonly year = new Date().getFullYear();
  protected readonly toolCount = this.toolService.tools().length;

  protected readonly navLinks = [
    { path: '/', label: 'Home' },
    { path: '/tools', label: 'All tools' },
    { path: '/guides', label: 'Guides' },
    { path: '/favorites', label: 'Favourites' },
  ];

  /** Category links, chunked into three footer columns. */
  protected readonly footerGroups = () => {
    const categories = this.toolService.categories();
    const perColumn = Math.ceil(categories.length / 2);
    return [
      {
        title: 'Categories',
        items: categories
          .slice(0, perColumn)
          .map((c) => ({ path: `/category/${c.id}`, label: c.name, external: false })),
      },
      {
        title: 'More categories',
        items: categories
          .slice(perColumn)
          .map((c) => ({ path: `/category/${c.id}`, label: c.name, external: false })),
      },
      {
        title: 'Site',
        items: [
          { path: '/tools', label: 'All tools', external: false },
          { path: '/guides', label: 'Guides', external: false },
          { path: '/changelog', label: 'What’s new', external: false },
          { path: '/favorites', label: 'Favourites', external: false },
          { path: '/about', label: 'About', external: false },
          { path: '/contact', label: 'Contact', external: false },
          { path: '/privacy', label: 'Privacy', external: false },
          { path: '/terms', label: 'Terms', external: false },
          { path: SOURCE_URL, label: 'Source code', external: true },
          { path: DONATION_URL, label: 'Buy me a coffee', external: true },
        ],
      },
    ];
  };
}
