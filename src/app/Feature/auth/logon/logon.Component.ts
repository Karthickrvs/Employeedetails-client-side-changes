import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../../Service/Service/Auth.service";


export class LoginComponent {

loginForm!:FormGroup;

constructor(
 private fb:FormBuilder,
 private authService:AuthService,
 private router:Router
){}

ngOnInit(){

 this.loginForm=this.fb.group({

  username:['',
  Validators.required],

  password:['',
  Validators.required]
 });
}

login(){

 if(this.loginForm.valid){

  this.authService
  .login(this.loginForm.value)
  .subscribe((res:any)=>{

    localStorage.setItem(
      'token',
      res.token);

    this.router.navigate(
      ['/employees']);
  });
 }
}
}