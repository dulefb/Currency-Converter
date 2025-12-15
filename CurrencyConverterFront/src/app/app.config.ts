import { ApplicationConfig, provideZoneChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { userReducer } from './store/reducers/user.reducer';
import { provideEffects } from '@ngrx/effects'
import { AppState } from './app.state';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { UserEffects } from './store/effects/user.effects';
import { provideServerRendering } from '@angular/ssr';
import { currencyReducer } from './store/reducers/currency.reducer';
import { CurrencyEffects } from './store/effects/currency.effects';
import { ratesReducer } from './store/reducers/rates.reducer';
import { RatesEffects } from './store/effects/rates.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(),
    provideStore<AppState>({
      userState:userReducer,
      currencyState:currencyReducer,
      ratesState:ratesReducer,
    }),
    provideEffects([UserEffects,CurrencyEffects,RatesEffects]),
    provideHttpClient(withFetch()),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
]
};
