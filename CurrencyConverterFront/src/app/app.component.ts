import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExchangeOfficeComponent } from "./components/exchange-office/exchange-office.component";
import { DashboardComponent } from "./components/dashboard/dashboard.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ExchangeOfficeComponent, DashboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CurrencyConverterFront';
}
