import { Currencies } from "../../interfaces/currencies";
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import * as CurrencyActions from '../actions/currency.action';
import { createReducer, on } from "@ngrx/store";


export interface CurrencyState extends EntityState<Currencies>{
    selectedCurrency:string | null;
}

export const adapter:EntityAdapter<Currencies> = createEntityAdapter<Currencies>();

export const initialState: CurrencyState = adapter.getInitialState({
    selectedCurrency:null
});

export const {
  selectAll,
  selectEntities,
  selectIds,
  selectTotal
} = adapter.getSelectors();

export const currencyReducer = createReducer(
    initialState,
    on(CurrencyActions.loadCurrenciesSucces,(state,{array})=>{
        // console.log(array);
        return adapter.upsertMany(array,state);
    }),
);  