export class employeedeletecomponenet{
    employeeService: any;

    constructor(){
        
    }
deleteEmployee(id: number) {

  const isConfirmed =
  confirm(
    'Are you sure you want to delete this employee?'
  );

  if (!isConfirmed)
    return;

  this.employeeService
      .deleteEmployee(id)
      .subscribe(() => {

        alert(
          'Employee deleted successfully'
        );

      });
}
}