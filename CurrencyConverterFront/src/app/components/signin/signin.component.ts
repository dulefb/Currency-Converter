import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../app.state';
import { FormsModule, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-signin',
    imports: [
        FormsModule,
        CommonModule
    ],
    templateUrl: './signin.component.html',
    styleUrl: './signin.component.css'
})
export class SigninComponent {

    constructor(private store:Store<AppState>){

    }

    name:string='';
    lastname:string='';
    email:string='';
    password:string='';

    firstnameFormControl = new FormControl('',[Validators.required]);
    lastnameFormControl = new FormControl('',[Validators.required]);
    emailFormControl = new FormControl('',[Validators.required,Validators.email]);
    passwordFormControl = new FormControl('',[Validators.required,Validators.minLength(8)]);

    onClick(){
        console.log(this.name);
        console.log(this.lastname);
        console.log(this.email);
        console.log(this.password);
    }
}
