import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { IPolizaType } from '../Components/Models/models.policy.types';
import { IPolizaStatus } from '../Components/Models/models.poliza.status';

@Injectable({
  providedIn: 'root',
})
export class PolizaTypeService {
  
  constructor() {}  
  private http = inject(HttpClient);
  private urlBase = environment.apiURL +  "/api/customerspolicytypes";

  public getPolicyTypes():Observable<IPolizaType[]> { 
    return this.http.get<IPolizaType[]>(this.urlBase);
  }

}