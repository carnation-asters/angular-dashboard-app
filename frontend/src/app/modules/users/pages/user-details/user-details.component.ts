import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/core/models/user.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Role } from 'src/app/core/models/role.enum';
import { AdminType } from 'src/app/core/models/admintype.enum';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
  standalone:false
})
export class UserDetailsComponent implements OnInit {

  userId!: string; // <-- change to string
  user!: User;
  loading = false;
  currentUser!: User;
  Role = Role;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Load current user from localStorage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser) as User;
    } else {
      alert('No logged-in user found!');
      this.router.navigate(['/login']);
      return;
    }

    // Get userId from route params as string
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) {
      alert('Invalid user ID!');
      this.router.navigate(['/users']);
      return;
    }
    this.userId = idParam;

    this.loadUser();
  }

  loadUser(): void {
    this.loading = true;
    this.userService.getUserById(this.userId).subscribe({
      next: (data) => {
        this.user = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.snackBar.open('Failed to load user!', 'Close', { duration: 3000 });
      }
    });
  }

  // Only show Delete button if currentUser is Supervisor Admin
  canDelete(): boolean {
    return this.currentUser.role === Role.Admin && this.currentUser.adminType === AdminType.Supervisor;
  }

  deleteUser(): void {
    if (!this.canDelete()) {
      alert('Only Supervisor admins can delete users.');
      return;
    }

    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(this.userId, this.currentUser).subscribe({
        next: () => {
          this.snackBar.open('User deleted successfully!', 'Close', { duration: 3000 });
          this.router.navigate(['/users']);
        },
        error: (err) => {
          console.error(err);
          this.snackBar.open(err.message || 'Failed to delete user', 'Close', { duration: 3000 });
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

  goToEdit(id: string): void { // <-- changed to string
    this.router.navigate(['/users', id, 'edit']);
  }
}