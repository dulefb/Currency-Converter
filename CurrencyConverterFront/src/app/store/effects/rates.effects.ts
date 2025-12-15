import { Injectable } from "@angular/core";
import * as RatesActions from "../actions/rates.action";
import { UserService } from "../../services/user.service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { merge, mergeMap, map, catchError, tap } from "rxjs";
import { HttpErrorResponse } from "@angular/common/http";
import { Router } from "@angular/router";
import { createAction } from "@ngrx/store";
import { SocketService } from "../../services/socket.service";
import { RatesService } from "../../services/rates.service";

@Injectable()
export class RatesEffects{
    constructor(
        private ratesService: RatesService,
        private socketService:SocketService,
        private action$: Actions,
        private router: Router
    ){}

    loadRatesWithBase = createEffect(()=>{
        return this.action$.pipe(
            ofType(RatesActions.loadRatesWithBase),
            mergeMap((action)=>this.ratesService.getRatesWithBase(action.code).pipe(
                map(value=>{
                    if(!value){
                        alert("Rates-effects: "+action.type);
                        throw new Error(action.type+' failed...');
                    }
                    return RatesActions.loadRatesWithBaseSucces({rates:value});
                }),
                catchError(value=>{throw new Error(value)})
            ))
        )
    });
}
