import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PolizaService } from '../../Services/service.poliza';
import { IPoliza } from '../Models/models.poliza';
import { MostrarErrores } from "../mostrar-errores/mostrar-errores";
import { extraerErrores } from '../../Funciones/extraererrores';
import { FormularioPoliza } from "../formulario-poliza/formulario-poliza";

@Component({
  selector: 'app-createpoliza',
  imports: [FormularioPoliza, MostrarErrores],
  templateUrl: './createpoliza.html',
  styleUrl: './createpoliza.css',
})
export class Createpoliza {

router = inject(Router);
_polizaService = inject(PolizaService);
errores: string []=[];

    guardarCambios(_poliza : IPoliza)
    {
        console.log(_poliza);
        this._polizaService.createPolicy(_poliza).subscribe({
            next:()=>{
                this.router.navigate(['polizas']);    
            }
            ,
            error:(err)=>{
                const errores = extraerErrores(err);
                this.errores=errores;
            }
        })
    }
}
