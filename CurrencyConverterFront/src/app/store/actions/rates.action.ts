import { createAction, props } from "@ngrx/store";
import { ExchangeRates } from "../../interfaces/exchange-rates";
import { RatesDto } from "../../interfaces/rates.dto";


export const loadRates = createAction(
    '[Exchange rates] load rates'
);

export const loadRatesSuccess = createAction(
    '[Exchange rates] load rates',
    props<{array:ExchangeRates[]}>()
);

export const loadRatesWithBase = createAction(
    '[Exchange rates] load rates with base',
    props<{code:string}>()
);

export const loadRatesWithBaseSucces = createAction(
    '[Exchange rates] load rates with base success',
    props<{rates:RatesDto[]}>()
);