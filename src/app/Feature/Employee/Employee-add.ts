import { Validators } from "@angular/forms";

export class EmployeeService {
 
constructor(){
    
}
this.employeeForm = this.fb.group({

 name:['', Validators.required],

 email:['',
 [
   Validators.required,
   Validators.email
 ]],

 department:['', Validators.required],

 salary:['',
 [
   Validators.required,
   Validators.min(1)
 ]],

 joiningDate:['', Validators.required]
});
}