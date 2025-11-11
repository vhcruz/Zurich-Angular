
import { Component, inject } from '@angular/core';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSelect, MatOption, MatSelectModule } from '@angular/material/select';
import { PolizaTypeService } from '../../Services/service.poliza.types';
import { IPolizaStatus } from '../../Components/Models/models.poliza.status';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { PolizaStatusService } from '../../Services/service.poliza.status';


@Component({
  selector: 'app-selector-polizastatus',
  imports: [MatFormFieldModule, MatSelectModule, MatInputModule, FormsModule],
  templateUrl: './selector-polizastatus.html'
})
export class SelectorPolizastatus {

    polizaStatusService = inject(PolizaStatusService);
    polizaStatus?:IPolizaStatus[];


constructor() {
  console.log('policy status');
    this.polizaStatusService.getPolicyStatus().subscribe( datos => {
      this.polizaStatus = datos;
    }
    );
  }
}
