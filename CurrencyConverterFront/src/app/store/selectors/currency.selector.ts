import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AppState } from "../../app.state";
import { adapter, CurrencyState, selectAll } from "../reducers/currency.reducer";

export const selectCurrencyState = createFeatureSelector<CurrencyState>('currencyState');

export const selectAllCurrencies = createSelector(
    selectCurrencyState,
    (state)=>selectAll(state)
)