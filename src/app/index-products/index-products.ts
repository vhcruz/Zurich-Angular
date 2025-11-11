import { C } from '@angular/cdk/keycodes';
import { Component, inject } from '@angular/core';
import { MatAnchor, MatButtonModule } from "@angular/material/button";
import { RouterLink, RouterOutlet } from '@angular/router';
import { CustomerService } from '../Services/service.customer';
import { ICustomer } from '../Components/Models/models.customer';
import { MatTableModule } from '@angular/material/table';
//import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-index-products',
  imports: [MatAnchor, MatButtonModule, RouterLink, MatTableModule], 
  templateUrl: './index-products.html',
  styleUrl: './index-products.css',
})
export class IndexProducts {
  _customerService = inject(CustomerService);
  customers?:ICustomer[];

  columnsToDisplay = ['id', 'rfc','firstName', 'paternal_surname', 'maternal_surname', 'email', 'homePhone', 'cellPhone', 'actions'];

  constructor(){
    this._customerService.getCustomers().subscribe(data=>{
      this.customers = data;
    }); 
  }

  deleteCustomer(id:number){
    console.log('eliminando customer con id '+id);
    this._customerService.delete(id).subscribe(()=>{
      this.loadCustomers();
    }); 
  }

  loadCustomers(){
    this._customerService.getCustomers().subscribe(data=>{this.customers = data;}); 
  }

}
