import { Component, EventEmitter, inject, Input, OnInit, Output, output, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatAnchor } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterLink } from '@angular/router';
import { CustomerService } from '../../Services/service.customer';
import { ICustomer } from '../Models/models.customer';

@Component({
  selector: 'app-formulario-customer',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatAnchor, RouterLink],
  templateUrl: './formulario-customer.html',
  styleUrl: './formulario-customer.css',
})
export class FormularioCustomer implements OnInit {

    private readonly formbuilder = inject(FormBuilder);

    @Input({required:true}) 
    titulo!: string;

    @Input()
    modelo?:ICustomer

    @Output() posteoFormulario=new EventEmitter<ICustomer>();

    ngOnInit(): void {
        if(this.modelo!=null)
        {
            this.formulario.patchValue(this.modelo);
        }
    }
    formulario = this.formbuilder.group({
        id: [0],
        rfc:[0],
        firstName: [''],
        paternal_surname: [''],
        maternal_surname: [''],
        email: [''],
        cellPhone: [''],
        homePhone: ['']
    });
    
     guardarCambios()
        {
            console.log(this.formulario.value);
            let _customer = this.formulario.value as ICustomer;
            this.posteoFormulario.emit(_customer);
        }
}
