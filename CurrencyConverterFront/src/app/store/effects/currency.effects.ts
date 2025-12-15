import { Injectable } from "@angular/core";
import * as CurrencyActions from "../actions/currency.action";
import { UserService } from "../../services/user.service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { merge, mergeMap, map, catchError, tap } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { createAction } from "@ngrx/store";
import { CurrencyService } from "../../services/currency.service";
import { SocketService } from "../../services/socket.service";

@Injectable()
export class CurrencyEffects{

    constructor(
        private currencyService:CurrencyService,
        private socketService:SocketService,
        private action$: Actions,
        private router: Router
    ){}

    loadCurrencies = createEffect(()=>{
            return this.action$.pipe(
                ofType(CurrencyActions.loadCurrencies),
                mergeMap((action)=>this.currencyService.getAllCurrencies().pipe(
                    map(value=>{
                        if(!value.status){
                            alert(value.message);
                            throw new Error(value.message);
                        }
                        console.log(value);
                        return CurrencyActions.loadCurrenciesSucces({array:value.body.cachedCurrencies});
                    }),
                    catchError((value)=>{throw new Error(value)})
                ))
            )
        });

    
}