import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { IPolizaStatus } from '../Components/Models/models.poliza.status';

@Injectable({
  providedIn: 'root',
})
export class PolizaStatusService {
  
  constructor() {}  
  private http = inject(HttpClient);
  private urlBase = environment.apiURL +  "/api/customerpolicystatus";

  public getPolicyStatus():Observable<IPolizaStatus[]>{
    return this.http.get<IPolizaStatus[]>(this.urlBase);
  }

}