import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../app.state';
import { FormsModule, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { selectUser } from '../../store/selectors/user.selector';
import { User } from '../../interfaces/user';
import * as UserActions from '../../store/actions/user.action';
import { first } from 'rxjs';

@Component({
    selector: 'app-signin',
    imports: [
    FormsModule,
    CommonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule
    ],
    templateUrl: './signin.component.html',
    styleUrl: './signin.component.css',
    standalone:true
})
export class SigninComponent implements OnInit{

    hide = true;
    user?:User;

    firstnameFormControl = new FormControl('',[Validators.required]);
    lastnameFormControl = new FormControl('',[Validators.required]);
    emailFormControl = new FormControl('',[Validators.required,Validators.email]);
    passwordFormControl = new FormControl('',[Validators.required,Validators.minLength(8)]);

    constructor(private store:Store<AppState>){

    }

    ngOnInit(): void {
        this.store.select(selectUser).subscribe(next=>{
            this.user=next;
        });
    }

    onClick(){
        // console.log(this.firstnameFormControl.value);
        // console.log(this.lastnameFormControl.value);
        // console.log(this.emailFormControl.value);
        // console.log(this.passwordFormControl.value);
        const user:User = {
            id:0,
            name: this.firstnameFormControl.value,
            lastname: this.lastnameFormControl.value,
            email: this.emailFormControl.value,
            password: this.passwordFormControl.value,
            conversions:undefined,
            created_at:undefined
        }
        this.store.dispatch(UserActions.signinUser({user}))
    }

    clickEvent(){
        this.hide = !this.hide;
    }
}
