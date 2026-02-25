import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/core/services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { User } from 'src/app/core/models/user.model';
import { Role } from 'src/app/core/models/role.enum';
import { AdminType } from 'src/app/core/models/admintype.enum';

@Component({
  selector: 'app-edit-user',
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css'],
  standalone: false
})

export class EditUserComponent implements OnInit {

  userForm!: FormGroup;
  userId!: string;  // <-- change to string
  loading = false;

  roles = [
    { label: 'Admin', value: Role.Admin },
    { label: 'Customer', value: Role.Customer }
  ];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Do NOT convert to Number; keep as string
    this.userId = this.route.snapshot.paramMap.get('id') || '';
    this.initForm();
    this.loadUser();
  }

  initForm(): void {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });
  }

  loadUser(): void {
    this.loading = true;

    this.userService.getUserById(this.userId).subscribe({
      next: (user: User) => {
        this.userForm.patchValue(user);
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  private handleAdminType(user: Partial<User>): Partial<User> {
  if (user.role === Role.Admin) {
    if (!user.adminType) {
      user.adminType = AdminType.Normal;
    }
  } else {
    // CLEAR adminType explicitly for non-admins
    user.adminType = undefined; // or delete user.adminType;
  }
  return user;
}

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.loading = true;

    const updatedUser: Partial<User> = { ...this.userForm.value };
    this.handleAdminType(updatedUser);

    this.userService.updateUser(this.userId, updatedUser).subscribe({
      next: () => {
        this.snackBar.open('User updated successfully!', 'Close', { duration: 3000 });
        this.router.navigate(['/users']);
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.snackBar.open('Update failed!', 'Close', { duration: 3000 });
      }
    });
  }
}
