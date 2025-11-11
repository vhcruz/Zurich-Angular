import { Routes } from '@angular/router';
import { Component } from '@angular/core';
import { IndexProducts } from './index-products/index-products';
import { CreateCustomer } from './Components/createcustomer/createcustomer';
import { EditarCustomer } from './Components/editar-customer/editar-customer';
import { Landing } from './Components/landing/landing';
import { IndexPolicies } from './index-policies/index-policies';
import { Createpoliza } from './Components/createpoliza/createpoliza';

export const routes: Routes = [
    {path:'', component:Landing},
    {path:'customers', component:IndexProducts},
    {path:'customers/crear', component:CreateCustomer},
    {path:'customers/editar/:id', component:EditarCustomer},
    {path:'polizas', component:IndexPolicies},
    {path:'polizas/crear', component:Createpoliza}
];
