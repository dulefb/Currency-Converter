import { ExchangeRates } from "../../interfaces/exchange-rates";
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on } from "@ngrx/store";
import * as RatesActions from '../actions/rates.action';

export interface RatesState extends EntityState<ExchangeRates>{
    selectedExchangeRate:number | null;
};

export const adapter:EntityAdapter<ExchangeRates> = createEntityAdapter<ExchangeRates>();

export const initialState:RatesState = adapter.getInitialState({
    selectedExchangeRate:-1
});

export const {
  selectAll,
  selectEntities,
  selectIds,
  selectTotal
} = adapter.getSelectors();

export const ratesReducer = createReducer(
    initialState,
    on(RatesActions.loadRatesSuccess,(state,{array})=>{
        return adapter.upsertMany(array,state);
    })
)