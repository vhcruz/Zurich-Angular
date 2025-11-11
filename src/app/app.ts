import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Weatherforecast } from './Services/weatherforecast';
import { Menu } from "./menu/menu";
import { CountryFooter } from "./Components/country-footer/country-footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 // protected readonly title = signal('Polizas.Angular');

  
  }

