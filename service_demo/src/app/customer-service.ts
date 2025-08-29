import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(){}
  name="vishal";

  getData()
  {
    console.log("hey vishal");
    return this.name;
  }
  
}
