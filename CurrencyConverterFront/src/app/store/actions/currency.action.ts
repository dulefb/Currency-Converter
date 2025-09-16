import { createAction, props } from "@ngrx/store";
import { Currencies } from "../../interfaces/currencies";


export const loadCurrencies = createAction(
    '[Currency] load currencies'
);

export const loadCurrenciesSucces = createAction(
    '[Currency] load currencies succes',
    props<{array:Currencies[]}>()
)