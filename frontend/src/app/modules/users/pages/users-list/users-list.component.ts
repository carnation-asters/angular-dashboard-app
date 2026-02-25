import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { UserService } from 'src/app/core/services/user.service';
import { User } from 'src/app/core/models/user.model';
import { Router } from '@angular/router';
import { Role } from 'src/app/core/models/role.enum';
import { AdminType } from 'src/app/core/models/admintype.enum';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.css'],
  standalone: false
})
export class UsersListComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = [ 'name', 'email', 'role', 'actions'];
  dataSource = new MatTableDataSource<User>([]);
  loading = false;
  roles = Role;
  currentUser!: User;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Load current user
    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
      alert('No logged-in user found!');
      return;
    }
    this.currentUser = JSON.parse(storedUser) as User;

    // Custom filter
    this.dataSource.filterPredicate = (data: User, filter: string) => {
      const searchStr = (data.name + data.email + Role[data.role]).toLowerCase();
      return searchStr.includes(filter);
    };

    this.loadUsers();
  }

  ngAfterViewInit(): void {
    // Attach paginator after view init
    this.dataSource.paginator = this.paginator;
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.dataSource.data = users;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = filterValue;

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  goToAdd(): void {
    this.router.navigate(['/users/add']);
  }

  goToEdit(id: string): void {
    this.router.navigate(['/users', id, 'edit']);
  }

  goToDetails(id: string): void {
    this.router.navigate(['/users', id]);
  }

  deleteUser(id: string): void {
    if (!this.currentUser) return;

    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id, this.currentUser).subscribe({
        next: () => {
          // Remove user from table
          this.dataSource.data = this.dataSource.data.filter(u => u.id !== id);
        },
        error: (err) => alert(err.message)
      });
    }
  }

  canDelete(): boolean {
    return this.currentUser.role === Role.Admin && this.currentUser.adminType === AdminType.Supervisor;
  }
}