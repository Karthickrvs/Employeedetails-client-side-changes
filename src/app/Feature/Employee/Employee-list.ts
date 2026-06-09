import { Employee } from "../../Service/models/Employee,model";
import { EmployeeService } from "../../Service/Service/employee.service";

export class EmployeeList {


employees:Employee[]=[];

constructor(
 private employeeService:
 EmployeeService){}

ngOnInit(){

 this.loadEmployees();
}

loadEmployees(){

 this.employeeService
 .getEmployees()
 .subscribe(res=>{

   this.employees=res;
 });
}
}