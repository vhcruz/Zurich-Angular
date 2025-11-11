import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAnchor } from "@angular/material/button";
import { Router, RouterLink } from "@angular/router";
import { CustomerService } from '../../Services/service.customer';
import { ICustomer } from '../Models/models.customer';
import { FormularioCustomer } from "../formulario-customer/formulario-customer";
import { extraerErrores } from '../../Funciones/extraererrores';
import { MostrarErrores } from "../mostrar-errores/mostrar-errores";

@Component({
  selector: 'app-createcustomer',
  imports: [FormularioCustomer, MostrarErrores],
  templateUrl: './createcustomer.html',
  styleUrl: './createcustomer.css',
})
export class CreateCustomer {
router = inject(Router);
_customerService = inject(CustomerService);
errores: string []=[];

    guardarCambios(_customer : ICustomer)
    {
        this._customerService.createCustomer(_customer).subscribe({
            next:()=>{
                this.router.navigate(['customers']);    
            },
            error:(err)=>{
                const errores = extraerErrores(err);
                this.errores=errores;
            }
        })
    }
}

