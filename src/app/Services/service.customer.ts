import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ICustomer } from '../Components/Models/models.customer';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  
  constructor() {}  
  private http = inject(HttpClient);
  private urlBase = environment.apiURL +  "/api/customers";


  public getCustomers():Observable<ICustomer[]> { 
    return this.http.get<ICustomer[]>(this.urlBase);
  }

 public createCustomer(customer: ICustomer) { 
    return this.http.post(this.urlBase, customer);
  }

  public getById(id: number): Observable<ICustomer> {
    return this.http.get<ICustomer>(`${this.urlBase}/${id}`);
  }

  public updateCustomer(customer: ICustomer ) {
    //return this.http.put(`${this.urlBase}/${customer.id}`, customer);
    return this.http.put(this.urlBase, customer);
  }

  public delete(id: number)
  {
    return this.http.delete(`${this.urlBase}/${id}`);
  }

}
