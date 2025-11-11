import { Weatherforecast } from './../../Services/weatherforecast';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
//import { Weatherforecast } from '../weatherforecast';

@Component({
  selector: 'app-landing',
  imports: [],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {

weatherforecastservice = inject(Weatherforecast);
  climas: any[] = [];

  constructor() {
    this.weatherforecastservice.obtenerClima().subscribe( datos => {
      this.climas = datos;
    }
     
    );
  }
}
