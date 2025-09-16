import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AppState } from "../../app.state";
import { adapter, CurrencyState } from "../reducers/currency.reducer";

export const selectCurrencyState = createFeatureSelector<CurrencyState>('currencyState');

export const selectAllCurrencies = createSelector(
    selectCurrencyState,
    adapter.getSelectors().selectAll
)