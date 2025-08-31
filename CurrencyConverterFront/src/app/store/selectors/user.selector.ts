import { createSelector } from "@ngrx/store";
import { AppState } from "../../app.state";
import { stat } from "fs";


export const selectUser = createSelector(
    (state:AppState) => state.userState,
    (userState)=>userState.user
);