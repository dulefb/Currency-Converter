import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AppState } from '../../app.state';
import { Store } from '@ngrx/store';
import { selectUser } from '../../store/selectors/user.selector';
import { User } from '../../interfaces/user';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-dashboard',
    imports: [
        RouterModule,
        CommonModule
    ],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{

    user?:User=undefined;
    constructor(private store:Store<AppState>,private router:Router){
        
    }

    ngOnInit(): void {
        this.store.select(selectUser).subscribe(next=>{
            this.user=next;
        });
    }
}
