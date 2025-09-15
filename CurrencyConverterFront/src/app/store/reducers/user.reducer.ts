import { createReducer, on } from "@ngrx/store";
import { User } from "../../interfaces/user";
import * as UserActions from '../actions/user.action';
import { stat } from "fs";

export interface UserState {
    user:User
}

export const initialState:UserState = {
    user:{
        id: 0,
        name: "",
        lastname: "",
        email: "",
        password: "",
        conversions: undefined,
        created_at: undefined
    }
};

export const userReducer = createReducer(
    initialState,
    on(UserActions.signinUserSuccess,(state,{user})=>{
        return{
            ...state,
            user
        };
    }),
    on(UserActions.loginUserSucces,(state,{user})=>{
        return {
            ...state,
            user
        }
    }),
    on(UserActions.logoutUser,(state)=>{
        sessionStorage.removeItem('Bearer');
        return initialState;
    })
);