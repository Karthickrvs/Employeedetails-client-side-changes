import { Routes } from "@angular/router";
import { LoginComponent } from "../auth/logon/logon.Component";
import { AuthGuard } from "../../Service/Guard/Auth.guard";

export class employeeroutingmodule{

const routes: Routes = [

{
 path:'login',
 component:LoginComponent
},

{
 path:'employees',
 component:EmployeeListComponent,
 canActivate:[AuthGuard]
},

{
 path:'employee/add',
 component:EmployeeAddComponent,
 canActivate:[AuthGuard]
},

{
 path:'employee/edit/:id',
 component:EmployeeEditComponent,
 canActivate:[AuthGuard]
},

{
 path:'employee/details/:id',
 component:EmployeeDetailsComponent,
 canActivate:[AuthGuard]
}
];
}