import { Component, OnInit, OnDestroy } from '@angular/core';
import { UserService } from 'src/app/core/services/user.service';
import { ActivityService } from 'src/app/core/services/activity.service';
import { User } from 'src/app/core/models/user.model';
import { LoginActivity } from 'src/app/core/models/login-activity.model';
import { MatTableDataSource } from '@angular/material/table';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-customer-dashboard',
  templateUrl: './customer-dashboard.component.html',
  styleUrls: ['./customer-dashboard.component.css'],
  standalone: false
})
export class CustomerDashboardComponent implements OnInit, OnDestroy {

  currentUser!: User;
  recentActivities = new MatTableDataSource<LoginActivity>([]);
  displayedColumns: string[] = ['loginTime'];
  isLoading = false;
  autoRefreshSub!: Subscription;

  constructor(
    private userService: UserService,
    private activityService: ActivityService
  ) {}

  ngOnInit(): void {
    // Get current user from local storage
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);

      this.userService.getUserById(user.id).subscribe({
        next: (userData: User) => {
          this.currentUser = userData;
          // Load the user's login activities
          this.fetchRecentLogins();
        },
        error: (err) => console.error('Error fetching user data', err)
      });
    }
  }

  fetchRecentLogins(): void {
    if (this.autoRefreshSub) {
      this.autoRefreshSub.unsubscribe();
    }

    // Load immediately
    this.loadRecentLogins();

    // Auto-refresh every 30s
    this.autoRefreshSub = interval(30000).subscribe(() => {
      this.loadRecentLogins();
    });
  }

  private loadRecentLogins(): void {
    this.isLoading = true;
    const startTime = Date.now();

    this.activityService.getRecentLogins().subscribe({
      next: (data) => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(1000 - elapsed, 0); // spinner at least 1s

        setTimeout(() => {
          // Filter only this user's logins
          const userLogins = data
            .filter(act => act.userId === this.currentUser.id)
            .sort((a, b) => new Date(b.loginTime).getTime() - new Date(a.loginTime).getTime())
            .slice(0, 15);

          this.recentActivities = new MatTableDataSource(userLogins);
          this.isLoading = false;
        }, remaining);
      },
      error: () => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(1000 - elapsed, 0);
        setTimeout(() => this.isLoading = false, remaining);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.autoRefreshSub) {
      this.autoRefreshSub.unsubscribe();
    }
  }
}