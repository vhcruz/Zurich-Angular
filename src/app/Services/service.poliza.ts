import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';
import { IPoliza } from '../Components/Models/models.poliza';

@Injectable({
  providedIn: 'root',
})
export class PolizaService {
  
  constructor() {}  
  private http = inject(HttpClient);
  private urlBase = environment.apiURL +  "/api/customerspolicies";


  public getPolicies():Observable<IPoliza[]> { 
    console.log('Obteniendo polizas desde '+this.urlBase);
    
    return this.http.get<IPoliza[]>(this.urlBase);
  }

 public createPolicy(policy: IPoliza) { 
    return this.http.post(this.urlBase, policy);
  }

  public getById(id: number): Observable<IPoliza> {
    return this.http.get<IPoliza>(`${this.urlBase}/${id}`);
  }

  public updatePolicy(policy: IPoliza ) {
    //return this.http.put(`${this.urlBase}/${customer.id}`, customer);
    return this.http.put(this.urlBase, policy);
  }

  public delete(id: number)
  {
    return this.http.delete(`${this.urlBase}/${id}`);
  }

}