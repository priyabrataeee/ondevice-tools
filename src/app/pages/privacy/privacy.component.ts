import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { ConsentService } from '../../core/consent.service';
import {
  ADS_ENABLED,
  CF_ANALYTICS_TOKEN,
  DONATION_URL,
  EMAIL,
  GA_MEASUREMENT_ID,
} from '../../core/site.config';

@Component({
  selector: 'app-privacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <div class="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
      <h1 class="text-3xl font-bold tracking-tight md:text-4xl">Privacy</h1>
      <p class="mt-3 text-lg text-muted">
        Our tool code processes files and text locally. The public site also uses analytics and
        is configured for advertising, which can use cookies. Local processing does not isolate
        page content from third-party scripts.
      </p>
      <p class="mt-2 text-sm text-faint">Last updated {{ updated }}</p>

      <div class="prose-qt mt-8">
        <h2>The one distinction that matters</h2>
        <p>
          Two different things happen on a page here, and it is worth separating them clearly
          rather than making a single sweeping claim.
        </p>
        <ul>
          <li>
<strong>Your tool content — processed locally.</strong> Our tool code processes your text and files in your browser. We do not intentionally send tool inputs, outputs or filenames to our analytics or advertising integrations.
          </li>
          <li>
            <strong>Your visit — measured, like on most sites.</strong> That you opened a
            particular page, roughly where in the world you are, and what browser you use. The ad
            network sees this, and uses cookies for it.
          </li>
        </ul>
        <p>
Advertising and analytics make network requests. Third-party scripts running on a page are a trust boundary; local processing is not a technical guarantee that those scripts cannot access page content.
        </p>

        <h2>How the tools work</h2>
        <p>
          Every tool runs as JavaScript inside your browser tab, using standard web APIs — Canvas
          for images, the File API for reading files you choose, Web Crypto for hashing, the
          built-in parsers for JSON and XML, and local libraries for other formats. The tool
          code does not upload files or text to a processing backend.
        </p>
        <p>
          Inspect a workflow with synthetic input using your browser's Network tab, and compare
          tool processing with analytics and ad requests. Test the tools you need offline before
          relying on cached resources. These checks do not guarantee the behavior of future code,
          browser extensions or third-party scripts. Avoid live credentials and sensitive records.
        </p>

        <h2>What is stored on your device</h2>
        <p>
          Four small values are kept in your browser's local storage so the site remembers your
          preferences between visits:
        </p>
        <ul>
          <li><code>qt.theme</code> — whether you chose light, dark or system appearance.</li>
          <li><code>qt.favorites</code> — the list of tools you saved.</li>
          <li><code>qt.recent</code> — the last few tools you opened.</li>
          <li><code>qt.background-motion</code> — your animation pause preference.</li>
        </ul>
        <p>
          These stay in your browser and are never transmitted. Clearing your site data removes
          them permanently, and every tool works exactly the same without them.
        </p>

        @if (adsEnabled) {
        <h2>Advertising</h2>
        <p>
          This site is free; individual tools may apply safety limits. <strong>Google AdSense</strong>
          is configured on tool pages. Display depends on provider approval and visitor settings.
          Search, category, saved-list, error and informational pages do not load the ad script.
        </p>
        <p>To be specific about what that involves:</p>
        <ul>
          <li>
            Google, as a third-party vendor, uses cookies to serve ads on this site. The
            DoubleClick DART cookie enables Google and its partners to serve ads based on your
            visit to this and other sites on the internet.
          </li>
          <li>
            Third-party vendors and ad networks may also use cookies, web beacons or similar
            technologies to measure ad performance and limit how often you see the same ad.
          </li>
          <li>
            These cookies may be used to show you personalised ads. Where required by law, you are
            asked for consent before that happens, and you can decline and still use every tool on
            the site.
          </li>
          <li>
            Ad creatives may use isolated frames, but their loader scripts run on the page. We do not pass tool content to those integrations.
          </li>
        </ul>
        <p>
          You can opt out of personalised advertising by Google at
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener nofollow"
            >Google Ads Settings</a
          >, and opt out of many other vendors at
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener nofollow"
            >aboutads.info</a
          >
          or
          <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener nofollow"
            >the NAI opt-out page</a
          >. Blocking ads with an extension also works, and nothing on the site breaks if you do —
          there is no wall, no nag and no reduced functionality.
        </p>
        <p>
          Google's own explanation of how it uses data from sites that use its services is at
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener nofollow"
            >policies.google.com/technologies/partner-sites</a
          >.
        </p>
        <p>
          If you would rather not see ads at all, blocking them is fine by us — and if you want to
          support the site directly instead, you can
          <a [href]="donationUrl" target="_blank" rel="noopener nofollow">buy me a coffee</a>.
        </p>
        }

        <h2>Analytics</h2>
        @if (analyticsEnabled || gaEnabled) {
          <p>Two measurement tools run on this site, and they differ in what they do:</p>
          <ul>
            @if (analyticsEnabled) {
              <li>
                <strong>Cloudflare Web Analytics</strong> — cookieless. It records page views and
                referrers in aggregate and does not identify you or follow you across sites.
              </li>
            }
            @if (gaEnabled) {
              <li>
                <strong>Google Analytics 4</strong> — sets first-party cookies (named
                <code>_ga</code> and <code>_ga_*</code>) to recognise a returning browser and
                measure which pages and tools get used. File downloads and form interactions are
                switched off, so those events are not collected.
              </li>
            }
          </ul>
          <p>
            Our analytics events measure visits and tool completion using only the tool identifier, not tool inputs, outputs or filenames. This describes our integration, not a browser-enforced restriction on third-party scripts.
            Clearing your site data removes the analytics cookies, and blocking either script leaves
            every tool working exactly as before.
          </p>
        } @else {
          <p>
            There is no analytics script on this site at all — nothing that records your visit on
            our behalf.
          </p>
        }

        <h2>Other third-party requests</h2>
        <ul>
          <li>
            <strong>Cloudflare</strong> serves every page as our host and, as with any web host,
            processes the network request itself.
          </li>
        </ul>
        <p>
          Tools whose required resources are cached can work without a connection. Downloads
          may be incomplete and browsers may clear stored resources. Offline operation is not a
          guarantee that no requests will be attempted or that nothing is sent when you reconnect.
        </p>

        <h2>Children</h2>
        <p>
          The site is not directed at children under 13 and we do not knowingly collect any
          personal information from them.
        </p>

        <h2>Where you are changes what happens</h2>
        <p>
          Our Google Consent Mode configuration uses regional defaults. These describe the
          signals our integration sends; they do not mean that the page makes no network requests.
        </p>
        <ul>
          <li>
            <strong>EEA, UK and Switzerland — opt in.</strong> Advertising and analytics storage
            start <em>denied</em> in Consent Mode. Google may still receive cookieless requests.
            Essential preferences such as your theme are separate. Tool processing does not
            require advertising consent.
          </li>
          <li>
            <strong>United States.</strong> The configured default is granted, subject to
            applicable consent choices and the advertising opt-out signal described below.
          </li>
          <li>
            <strong>Other regions.</strong> The current configuration also defaults to granted.
            Contact our privacy address if you have questions about processing in your region.
          </li>
        </ul>

        <h3>Global Privacy Control</h3>
        <p>
          If your browser or an extension sends
          <a href="https://globalprivacycontrol.org/" target="_blank" rel="noopener nofollow"
            >Global Privacy Control</a
          >, this site sends denied values for ad_storage, ad_user_data and ad_personalization
          through our Consent Mode integration. This signal does not change
          analytics_storage in our implementation; analytics follows its separate regional consent
          settings and is not necessarily cookieless.
        </p>
        @if (consent.optedOutBySignal()) {
          <p><strong>Your browser is sending that signal now, and it has been applied.</strong></p>
        }

        <h3 id="privacy-choices">Changing your mind</h3>
        <p>
          @if (consent.canManage()) {
            Use
            <button type="button" class="underline" (click)="consent.openPrivacyChoices()">
              Your privacy choices
            </button>
            here or in the footer of any page to reopen the consent dialog and change or withdraw
            what you chose.
          } @else {
            Ad-free pages do not load Google's ad messaging script. You can
            <a routerLink="/tools/json-formatter" [queryParams]="{ 'privacy-choices': '1' }">open advertising privacy choices on a tool page</a>.
            When Google's consent control is available, the dialog opens there automatically.
            If it does not appear, use the provider opt-out links above or contact our privacy address.
          }
          Clearing this site's browser data removes its local preferences and first-party cookies;
          third-party cookies and provider-held records may need separate controls.
        </p>

        <h2>Your rights</h2>
        <p>
          We do not operate user accounts or a tool-input database. For access, deletion or other
          privacy requests concerning this site, contact
          <a [href]="'mailto:' + privacyEmail">{{ privacyEmail }}</a>. Analytics and hosting providers
          may hold visit records; their policies and controls are linked above. Browser cleanup
          is not a provider deletion request. Clearing your browser's site data removes
          locally stored site data, but not provider-held records or all third-party cookies.
        </p>

        <h2>Changes to this page</h2>
        <p>
          If what the site does changes, this page changes with it, and the date at the top is
          updated. It is meant to describe reality rather than to cover us; if you find a
          statement here that is not accurate, please report it.
        </p>

        <h2>Contact</h2>
        <p>
          Questions, corrections or data-protection requests about this page:
          <a [href]="'mailto:' + privacyEmail">{{ privacyEmail }}</a>. More on how the site is built
          and funded is on the <a routerLink="/about">about page</a>.
        </p>
      </div>
    </div>
  `,
})
export class PrivacyComponent implements OnInit {
  private readonly seo = inject(SeoService);

  protected readonly privacyEmail = EMAIL.privacy;
  protected readonly donationUrl = DONATION_URL;
  protected readonly updated = 'December 2026';

  /**
   * The disclosures below are gated on what the build actually does, so this
   * page cannot describe advertising or analytics that is not running — or stay
   * silent about either once it is.
   */
  protected readonly adsEnabled = ADS_ENABLED;
  protected readonly analyticsEnabled = CF_ANALYTICS_TOKEN.length > 0;
  protected readonly gaEnabled = GA_MEASUREMENT_ID.startsWith('G-');
  protected readonly consent = inject(ConsentService);

  ngOnInit(): void {
    this.seo.apply({
      title: 'Privacy',
      description:
        'What OnDevice Tools does and does not collect. Your files are processed in your browser and never uploaded; advertising and analytics are disclosed in full.',
      path: '/privacy',
    });
  }
}
