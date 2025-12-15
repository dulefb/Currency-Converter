import { ExchangeRates } from "../../interfaces/exchange-rates";
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on } from "@ngrx/store";
import * as RatesActions from '../actions/rates.action';
import { RatesDto } from "../../interfaces/rates.dto";

export interface RatesState extends EntityState<ExchangeRates>{
    selectedExchangeRate:number | null;
    baseCurrencyRates:RatesDto[];
};

export const adapter:EntityAdapter<ExchangeRates> = createEntityAdapter<ExchangeRates>();

export const initialState:RatesState = adapter.getInitialState({
    selectedExchangeRate:-1,
    baseCurrencyRates:[]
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
        // console.log(array);
        return adapter.upsertMany(array,state);
    }),
    on(RatesActions.loadRatesWithBaseSucces,(state,{rates})=>{
        return {
            ...state,
            baseCurrencyRates:rates
        }
    })
)