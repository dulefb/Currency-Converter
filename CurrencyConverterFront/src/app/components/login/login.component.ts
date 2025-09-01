import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, FormControl, Validators } from '@angular/forms';
import { AppState } from '../../app.state';
import { Store } from '@ngrx/store';
import { ConversionsComponent } from "../conversions/conversions.component";

@Component({
    selector: 'app-login',
    imports: [
    FormsModule,
    CommonModule
],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class LoginComponent {

    constructor(private store:Store<AppState>){

    }

    email:string='';
    password:string='';

    emailFormControl = new FormControl('',[Validators.required,Validators.email]);
    passwordFormControl = new FormControl('',[Validators.required,Validators.minLength(8)]);

    onClick(){
        console.log(this.email);
        console.log(this.password);
    }

}
