import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExchangeOfficeComponent } from "./components/exchange-office/exchange-office.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-root',
    imports: [
      RouterOutlet, 
      DashboardComponent,
      FormsModule,
    ],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CurrencyConverterFront';
}
