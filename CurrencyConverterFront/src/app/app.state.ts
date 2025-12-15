import { CurrencyState } from "./store/reducers/currency.reducer";
import { RatesState } from "./store/reducers/rates.reducer";
import { UserState } from "./store/reducers/user.reducer";

export interface AppState{
    userState:UserState,
    currencyState:CurrencyState,
    ratesState:RatesState
}