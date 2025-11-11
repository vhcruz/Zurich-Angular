import { Component, inject } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import { PolizaTypeService } from '../../Services/service.poliza.types';
import { IPolizaType } from '../../Components/Models/models.policy.types';

interface Food {
  value: string;
  viewValue: string;
}

/**
 * @title Basic select
 */
@Component({
  selector: 'app-selector',
  templateUrl: './selector.html',
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule],
})
export class Selector {

  polizaTypeService = inject(PolizaTypeService);
polizaTypes?:IPolizaType[];


constructor() {
    this.polizaTypeService.getPolicyTypes().subscribe( datos => {
      this.polizaTypes = datos;
    }
    );
  }

  /*foods: Food[] = [
    {value: 'vida-0', viewValue: 'Vida'},
    {value: 'automovil-1', viewValue: 'Automóvil'},
    {value: 'vida-2', viewValue: 'Vida'},
    {value: 'hogar-3', viewValue: 'Hogar'},
  ];*/
  
}