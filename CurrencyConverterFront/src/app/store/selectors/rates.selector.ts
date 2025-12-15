import { createFeatureSelector, createSelector } from "@ngrx/store";
import { RatesState, selectAll } from "../reducers/rates.reducer";
import { createSecretKey } from "crypto";


export const selectRatesState = createFeatureSelector<RatesState>('ratesState');

export const selectAllRates = createSelector(
    selectRatesState,
    (state)=>selectAll(state)
);

export const selectBaseCurrencyRates = createSelector(
    selectRatesState,
    (state)=>state.baseCurrencyRates
)