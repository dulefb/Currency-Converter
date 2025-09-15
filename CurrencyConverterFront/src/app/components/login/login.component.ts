import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { AppState } from '../../app.state';
import { Store } from '@ngrx/store';
import { ConversionsComponent } from "../conversions/conversions.component";
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { User } from '../../interfaces/user';
import * as UserActions from '../../store/actions/user.action';

@Component({
    selector: 'app-login',
    imports: [
    FormsModule,
    CommonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule
],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {

    constructor(private store:Store<AppState>){

    }

    hide=true;

    emailFormControl = new FormControl('',[Validators.required,Validators.email]);
    passwordFormControl = new FormControl('',[Validators.required,Validators.minLength(8)]);

    onClick(){
        const user:User = {
            id: null,
            name: null,
            lastname: null,
            email: this.emailFormControl.value,
            password: this.passwordFormControl.value,
            conversions: undefined,
            created_at: undefined
        }

        this.store.dispatch(UserActions.loginUser({user}));
    }

    clickEvent(){
        this.hide = !this.hide;
    }

}
