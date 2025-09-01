import { createAction, props } from "@ngrx/store";
import { User } from "../../interfaces/user";



export const signinUser = createAction(
    '[User] signin user',
    props<{user:User}>()
);

export const signinUserSuccess = createAction(
    '[User] signin user success',
    props<{user:User}>()
);

export const loginUser = createAction(
    '[User] login user',
    props<{user:User}>()
)

export const loginUserSucces = createAction(
    '[User] login user succes',
    props<{user:User}>()
)

export const logoutUser = createAction(
    '[User] logout user'
);

