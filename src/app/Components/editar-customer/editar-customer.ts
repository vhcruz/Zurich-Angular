import { Component, inject, Input, input, numberAttribute, OnInit } from '@angular/core';
import { transform } from 'typescript';
import { CustomerService } from '../../Services/service.customer';
import { C } from '@angular/cdk/keycodes';
import { ICustomer } from '../Models/models.customer';
import { Router } from '@angular/router';
import { FormularioCustomer } from "../formulario-customer/formulario-customer";

@Component({
  selector: 'app-editar-customer',
  imports: [FormularioCustomer],
  templateUrl: './editar-customer.html',
  styleUrl: './editar-customer.css',
})

export class EditarCustomer implements OnInit {

  @Input({transform: numberAttribute})
  id!: number;

  CustomerService = inject(CustomerService);
  Router = inject(Router);
  modelo?: ICustomer;

  ngOnInit(): void {
    this.CustomerService.getById(this.id).subscribe((data) => {
      this.modelo = data;
    });
  }

  guardarCambios(_customer : ICustomer) {
    console.log('grabando cambios en editar customer');
      this.CustomerService.updateCustomer(_customer).subscribe(() => {
        this.Router.navigate(['/customers']);
      });
  }
}
