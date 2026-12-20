import { provideHttpClient, withFetch } from '@angular/common/http';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideZonelessChangeDetection,
  DOCUMENT,
  importProvidersFrom,
  REQUEST_CONTEXT,
} from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
  withNoIncrementalHydration,
} from '@angular/platform-browser';
import { provideRouter, withViewTransitions } from '@angular/router';

import { HomeLazyModule } from '@awdlab/home';
import { provideJigControls, withAutoColorScheme } from '@awdlab/jig/api/ng';
import { ProjectsLazyModule } from '@awdlab/projects';
import {
  awdware,
  Environment,
  initializeEnvironment,
  provideAwdColorSchemeStorage,
  ThemeService,
  TranslationService,
} from '@awdlab/shared';
import { TimelineLazyModule } from '@awdlab/timeline';

import { routes } from './routes';

const appModules = [HomeLazyModule, ProjectsLazyModule, TimelineLazyModule];

export const appConfig: ApplicationConfig = {
  providers: [
    importProvidersFrom(...appModules),
    provideZonelessChangeDetection(),
    provideJigControls(
      {
        logLevel: 'warn',
        theme: { preset: awdware },
        defaults: {
          tooltip: { placement: 'top', offset: 10, showArrow: false, showDelay: 0, hideDelay: 0 },
        },
      },
      withAutoColorScheme()
    ),
    // After withAutoColorScheme, so the theme cookie replaces its localStorage.
    provideAwdColorSchemeStorage(),
    provideRouter(
      routes,
      withViewTransitions({
        skipInitialTransition: true,
      })
    ),
    provideAppInitializer(async () => {
      inject(ThemeService).init();
      const translations = inject(TranslationService).init();
      const win = inject(DOCUMENT).defaultView;
      // On the server, server.ts hands over environment.json (no network); in the browser, fetch it.
      const context = inject(REQUEST_CONTEXT, { optional: true }) as {
        environment?: Environment;
      } | null;
      const env =
        context?.environment ??
        (await fetch(`${win?.location.origin}/environment.json`).then(r => r.json()));
      initializeEnvironment(env);
      await translations;
    }),
    provideHttpClient(withFetch()),
    provideClientHydration(withEventReplay(), withNoIncrementalHydration()),
  ],
};
