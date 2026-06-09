import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import {
  ActivatedRoute,
  Router
} from '@angular/router';
import { EmployeeService }from '../../../core/services/employee.service';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html'
})
export class EmployeeEditComponent
implements OnInit {

  employeeForm!: FormGroup;
  employeeId!: number;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.employeeId =
      Number(this.route.snapshot.paramMap.get('id'));

    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [
        Validators.required,
        Validators.email
      ]],
      department: ['', Validators.required],
      salary: ['', [
        Validators.required,
        Validators.min(1)
      ]],
      joiningDate: ['', Validators.required]
    });

    this.loadEmployee();
  }

  loadEmployee() {

    this.employeeService
      .getEmployeeById(this.employeeId)
      .subscribe(res => {

        this.employeeForm.patchValue({
          name: res.name,
          email: res.email,
          department: res.department,
          salary: res.salary,
          joiningDate: res.joiningDate
        });

      });
  }

  updateEmployee() {

    if (this.employeeForm.invalid)
      return;

    this.employeeService
      .updateEmployee(
        this.employeeId,
        this.employeeForm.value
      )
      .subscribe(() => {

        alert('Employee Updated Successfully');

        this.router.navigate(['/employees']);
      });
  }
}