import { C } from '@angular/cdk/keycodes';
import { Component, inject } from '@angular/core';
import { MatAnchor, MatButtonModule } from "@angular/material/button";
import { RouterLink, RouterOutlet } from '@angular/router';
import { PolizaService } from '../Services/service.poliza';
import { IPoliza } from '../Components/Models/models.poliza';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-index-policies',
  imports: [MatAnchor, MatButtonModule, RouterLink, MatTableModule],
  templateUrl: './index-policies.html',
  styleUrl: './index-policies.css',
})
export class IndexPolicies {

    _policyService = inject(PolizaService);
  policies?:IPoliza[];

  columnsToDisplay = ['id','customerid', 'policytype', 'startdate', 'expirydate', 'insuredamount', 'state', 'actions'];

  constructor(){
    console.log('Cargando polizas...', this._policyService.getPolicies());
    this._policyService.getPolicies().subscribe(data=>{
      this.policies = data;
    }); 
  }

  deletePolicy(id:number){
    console.log('eliminando poliza con id '+id);
    this._policyService.delete(id).subscribe(()=>{
      //this.customers = this.customers?.filter(c=>c.id !== id);
      this.loadPolicies();
    }); 
  }

  loadPolicies(){
    this._policyService.getPolicies().subscribe(data=>{this.policies = data;}); 
  }


}
