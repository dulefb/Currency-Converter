import { Routes } from '@angular/router';
import { SigninComponent } from './components/signin/signin.component';
import { LoginComponent } from './components/login/login.component';
import { ExchangeOfficeComponent } from './components/exchange-office/exchange-office.component';
import { ConversionsComponent } from './components/conversions/conversions.component';

export const routes: Routes = [
    {
        path:'',
        component:ExchangeOfficeComponent
    },
    {
        path: 'signin',
        component: SigninComponent,
    },
    {
        path: 'login',
        component: LoginComponent,
    },
    {
        path: 'exchange',
        component: ExchangeOfficeComponent,
    },
    {
        path: 'conversion-history',
        component: ConversionsComponent
    }
];
