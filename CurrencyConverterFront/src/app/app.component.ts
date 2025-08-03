import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ExchangeOfficeComponent } from "./components/exchange-office/exchange-office.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ExchangeOfficeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CurrencyConverterFront';
}
