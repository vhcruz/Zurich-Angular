import {Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { Weatherforecast } from '../../Services/weatherforecast';
import { CustomerService } from '../../Services/service.customer';
import { ICustomer } from '../../Components/Models/models.customer';

interface Food {
  value: string;
  viewValue: string;
}

@Component({
  selector: 'app-selector-customers',
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule],
  templateUrl: './selector-customers.html',
})
export class SelectorCustomers {

  customerService = inject(CustomerService);
  customers?:ICustomer[];
    
  weatherforecastservice = inject(Weatherforecast);
  climas: any[] = [];

  constructor() {
    this.weatherforecastservice.obtenerClima().subscribe( datos => {
      this.climas = datos;
    }
    );

    this.customerService.getCustomers().subscribe(data=>{
      this.customers = data;
      }); 
  }
  
}
