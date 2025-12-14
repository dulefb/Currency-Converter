import { createAction, props } from "@ngrx/store";
import { ExchangeRates } from "../../interfaces/exchange-rates";


export const loadRates = createAction(
    '[Exchange rates] load rates'
);

export const loadRatesSuccess = createAction(
    '[Exchange rates] load rates',
    props<{array:ExchangeRates[]}>()
);