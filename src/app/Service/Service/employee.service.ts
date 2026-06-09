import { HttpClient } from "@angular/common/http";
import { Employee } from "../models/Employee,model";
import { environment } from "../../Environmants/Environment";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn:'root'
})
export class EmployeeService {

 constructor(private http:HttpClient){}

 getEmployees(){
   return this.http.get<Employee[]>(
      `${environment.apiUrl}/employee`);
 }

 getEmployee(id:number){
   return this.http.get<Employee>(
      `${environment.apiUrl}/employee/${id}`);
 }

 addEmployee(employee:any){
   return this.http.post(
      `${environment.apiUrl}/employee`,
      employee);
 }

 updateEmployee(id:number,employee:any){
   return this.http.put(
      `${environment.apiUrl}/employee/${id}`,
      employee);
 }

 deleteEmployee(id:number){
   return this.http.delete(
      `${environment.apiUrl}/employee/${id}`);
 }
}