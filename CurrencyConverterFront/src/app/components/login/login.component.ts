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
        console.log(this.emailFormControl.value);
        console.log(this.passwordFormControl.value);
    }

    clickEvent(){
        this.hide = !this.hide;
    }

}
