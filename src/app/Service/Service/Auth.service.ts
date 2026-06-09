import { HttpClient } from "@angular/common/http";
import { environment } from "../../Environmants/Environment";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn:'root'
})
export class AuthService {

 constructor(private http:HttpClient){}

 login(data:any){
   return this.http.post(
     `${environment.apiUrl}/auth/login`,
     data);
 }
}