import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService } from 'src/app/core/services/user.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Role } from 'src/app/core/models/role.enum';
import { User } from 'src/app/core/models/user.model';

@Component({
  selector: 'app-add-user',
  templateUrl: './add-user.component.html',
  styleUrls: ['./add-user.component.css'],
  standalone: false
})


export class AddUserComponent {

  userForm: FormGroup;
  loading = false;

  roles = [
    { label: 'Admin', value: Role.Admin },
    { label: 'Customer', value: Role.Customer }
  ];

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: [null, Validators.required] // ensure numeric enum
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    // Prepare payload explicitly without id
    const newUser: Omit<User, 'id'> = {
      name: this.userForm.value.name,
      email: this.userForm.value.email,
      password: this.userForm.value.password,
      role: Number(this.userForm.value.role) // ensure numeric
    };

    this.userService.addUser(newUser).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('User added successfully!', 'Close', { duration: 3000 });
        this.router.navigate(['/users']);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.snackBar.open('Something went wrong!', 'Close', { duration: 3000 });
      }
    });
  }
}

