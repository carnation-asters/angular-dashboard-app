import { 
  Component, 
  OnInit, 
  OnDestroy 
} from '@angular/core';

import { UserService } from '../../../../core/services/user.service';
import { ActivityService } from '../../../../core/services/activity.service';
import { DashboardChartService, ChartData } from '../../../../core/services/dashboardchart.service';

import { User } from '../../../../core/models/user.model';
import { Role } from '../../../../core/models/role.enum';
import { LoginActivity } from '../../../../core/models/login-activity.model';

import { MatTableDataSource } from '@angular/material/table';
import { Router } from '@angular/router';

import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  standalone:false
})
export class AdminDashboardComponent implements OnInit, OnDestroy {

  // Users & stats
  users: User[] = [];
  totalUsers = 0;
  totalAdmins = 0;
  totalCustomers = 0;

  // ngx-charts data
  roleData: ChartData[] = [];
  adminTypeData: ChartData[] = [];
  loginBarData: ChartData[] = [];
  view: [number, number] = [500, 400];

  // Logged-in user info
  currentUserName: string = '';
  currentUserRole: string = '';

  // Recent logins table
  isLoading = false;
  autoRefreshSub!: Subscription;
  recentActivities = new MatTableDataSource<LoginActivity>();
  displayedColumns: string[] = ['name', 'email', 'role', 'loginTime'];

  constructor(
    private userService: UserService,
    private activityService: ActivityService,
    private dashboardChartService: DashboardChartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Get logged-in user
    const user = localStorage.getItem('currentUser');
    if (user) {
      const parsedUser = JSON.parse(user);
      this.currentUserName = parsedUser.name;
      this.currentUserRole = parsedUser.role === 0 ? 'Admin' : 'Customer';
    }

    // Load user statistics
    this.userService.getUsers().subscribe(users => {
      this.users = users;
      this.totalUsers = users.length;
      this.totalAdmins = users.filter(u => u.role === Role.Admin).length;
      this.totalCustomers = users.filter(u => u.role === Role.Customer).length;
    });

    // Load charts
    this.dashboardChartService.getRoleDistribution().subscribe(data => this.roleData = data);
    this.dashboardChartService.getAdminTypeDistribution().subscribe(data => this.adminTypeData = data);
    this.dashboardChartService.getLoginsPer3Hours().subscribe(data => this.loginBarData = data);
  }

  // Button handler: Fetch recent login activity
  fetchRecentLogins(): void {
    if (this.autoRefreshSub) {
      this.autoRefreshSub.unsubscribe();
    }

    // Load immediately
    this.loadRecentLogins();

    // Auto-refresh every 30 seconds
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
        const remaining = Math.max(1000 - elapsed, 0); // ensure at least 1s spinner

        setTimeout(() => {
          const sorted = data
            .sort((a, b) =>
              new Date(b.loginTime).getTime() - new Date(a.loginTime).getTime()
            )
            .slice(0, 15);

          this.recentActivities = new MatTableDataSource(sorted);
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