const routes: Routes = [

 {
   path:'',
   redirectTo:'login',
   pathMatch:'full'
 },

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