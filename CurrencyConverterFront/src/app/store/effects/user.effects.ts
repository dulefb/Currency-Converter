import { Injectable } from "@angular/core";
import * as UserActions from '../actions/user.action';
import { UserService } from "../../services/user.service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { merge, mergeMap, map, catchError, tap } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { createAction } from "@ngrx/store";


@Injectable()
export class UserEffects{
    
    constructor(
        private userService:UserService,
        private action$: Actions,
        private router: Router
    ){
        
    }

    signupUser = createEffect(()=>{
        return this.action$.pipe(
            ofType(UserActions.signinUser),
            mergeMap((action)=>this.userService.signupUser(action.user).pipe(
                map(value=>{
                    if(!value.status){
                        alert(value.message);
                        throw new Error(value.message);
                    }

                    if(value.token){
                        alert(value.message);
                        sessionStorage.setItem('Bearer',value.token);
                    }

                    return UserActions.signinUserSuccess({user:value.body});
                }),
                catchError((value)=>{throw new Error(value)})
            )),
            tap(()=>{
                this.router.navigateByUrl('/');
                alert('Sign in succes');
            })
        )
    });

    loginUser = createEffect(()=>{
        return this.action$.pipe(
            ofType(UserActions.loginUser),
            mergeMap((action)=>this.userService.loginUser(action.user).pipe(
                map(value=>{
                    if(!value.status){
                        alert(value.message);
                        throw new Error(value.message);
                    }

                    if(value.token){
                        alert(value.message);
                        sessionStorage.setItem('Bearer',value.token);
                    }

                    return UserActions.loginUserSucces({user:value.body});
                }),
                catchError((value)=>{throw new Error(value)})
            )),
            tap(()=>{
                this.router.navigateByUrl('/');
                alert('Login succes');
            })
        )
    });


}