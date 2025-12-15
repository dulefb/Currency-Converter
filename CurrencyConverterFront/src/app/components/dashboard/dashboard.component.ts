import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AppState } from '../../app.state';
import { Store } from '@ngrx/store';
import { selectUser } from '../../store/selectors/user.selector';
import { User } from '../../interfaces/user';
import { CommonModule } from '@angular/common';
import { } from '@angular/material';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import * as UserActions from '../../store/actions/user.action';
import * as CurrencyActions from '../../store/actions/currency.action';
import { SocketService } from '../../services/socket.service';
@Component({
    selector: 'app-dashboard',
    imports: [
        RouterModule,
        CommonModule,
        MatButtonModule, 
        MatDividerModule, 
        MatIconModule
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{

    user?:User=undefined;
    constructor(private store:Store<AppState>,private router:Router,private socketService: SocketService){
        this.socketService.connectSocket();
    }

    ngOnInit(): void {
        this.store.select(selectUser).subscribe(next=>{
            this.user=next;
        });
        this.socketService.listenForDataCurrencies()
            .subscribe(next=>{
                this.store.dispatch(CurrencyActions.loadCurrenciesSucces({array:next.cachedCurrencies}));
            });
    }

    onLogout() {
        this.store.dispatch(UserActions.logoutUser());
    }
}
