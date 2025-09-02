import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from '../../app.state';
import { FormsModule, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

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
export class SigninComponent {

    constructor(private store:Store<AppState>){

    }

    hide = true;

    firstnameFormControl = new FormControl('',[Validators.required]);
    lastnameFormControl = new FormControl('',[Validators.required]);
    emailFormControl = new FormControl('',[Validators.required,Validators.email]);
    passwordFormControl = new FormControl('',[Validators.required,Validators.minLength(8)]);

    onClick(){
        console.log(this.firstnameFormControl.value);
        console.log(this.lastnameFormControl.value);
        console.log(this.emailFormControl.value);
        console.log(this.passwordFormControl.value);
    }

    clickEvent(){
        this.hide = !this.hide;
    }
}
