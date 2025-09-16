import { CurrencyState } from "./store/reducers/currency.reducer";
import { UserState } from "./store/reducers/user.reducer";

export interface AppState{
    userState:UserState,
    currencyState:CurrencyState
}