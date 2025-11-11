import {ChangeDetectionStrategy, Component, EventEmitter, inject, Input, Output} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatAnchor } from '@angular/material/button';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { DatePicker } from '../../Controls/date-picker/date-picker';
import { Selector } from '../../Controls/selector/selector'; 
import { IPoliza } from '../Models/models.poliza';
import { Weatherforecast } from '../../Services/weatherforecast';
import { SelectorCustomers } from "../../Controls/selector-customers/selector-customers";
import { SelectorPolizastatus } from "../../Controls/selector-polizastatus/selector-polizastatus";


@Component({
  selector: 'app-formulario-poliza',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatAnchor, RouterLink, DatePicker, Selector, SelectorCustomers, SelectorPolizastatus],
  templateUrl: './formulario-poliza.html',
  styleUrl: './formulario-poliza.css',
})
export class FormularioPoliza {

  weatherforecastservice = inject(Weatherforecast);
    climas: any[] = [];
  
    constructor() {
      console.log('obtenerClima() desde formulario poliza');
      this.weatherforecastservice.obtenerClima().subscribe( datos => {
        this.climas = datos;
      }
      );
    }
    
  private readonly formbuilder = inject(FormBuilder);

    @Input({required:true}) 
    titulo!: string;

    @Input()
    modelo?:IPoliza

    @Output() posteoFormulario=new EventEmitter<IPoliza>();

    ngOnInit(): void {
        if(this.modelo!=null)
        {
            this.formulario.patchValue(this.modelo);
        }
    }
    formulario = this.formbuilder.group({
        id: [0],
        customerid: [0],
        policytype: [0],
        startdate: [''],
        expirydate: [''],
        insuredamount: [''],
        state: [0]
    });
    
     guardarCambios()
        {
            console.log(this.formulario.value);
            let _poliza = this.formulario.value as IPoliza;
            this.posteoFormulario.emit(_poliza);
        }

}



