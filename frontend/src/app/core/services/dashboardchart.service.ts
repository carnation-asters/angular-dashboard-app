import { Injectable } from '@angular/core';
import { UserService } from './user.service';
import { ActivityService } from './activity.service';
import { map, Observable } from 'rxjs';

export interface ChartData {
  name: string;
  value: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardChartService {

  constructor(
    private userService: UserService,
    private activityService: ActivityService
  ) {}

  // Pie chart: Admins vs Customers
  getRoleDistribution(): Observable<ChartData[]> {
    return this.userService.getUsers().pipe(
      map(users => {
        const admins = users.filter(u => u.role === 0).length;
        const customers = users.filter(u => u.role === 1).length;
        return [
          { name: 'Admins', value: admins },
          { name: 'Customers', value: customers }
        ];
      })
    );
  }

  // Pie chart: Admin Normal vs Admin Supervisor
  getAdminTypeDistribution(): Observable<ChartData[]> {
    return this.userService.getUsers().pipe(
      map(users => {
        const admins = users.filter(u => u.role === 0);
        const normal = admins.filter(a => a.adminType === 'Normal').length;
        const supervisor = admins.filter(a => a.adminType === 'Supervisor').length;
        return [
          { name: 'Normal Admins', value: normal },
          { name: 'Supervisor Admins', value: supervisor }
        ];
      })
    );
  }

  // Bar chart: Logins per 3 hours
  getLoginsPer3Hours(): Observable<ChartData[]> {
    return this.activityService.getRecentLogins().pipe(
      map(activities => {
        const counts = Array(8).fill(0); // 24 hours / 3 = 8 intervals
        activities.forEach(a => {
          const date = new Date(a.loginTime);
          const hour = date.getHours();
          const index = Math.floor(hour / 3);
          counts[index]++;
        });

        return counts.map((value, i) => ({
          name: `${i*3}:00-${i*3+3}:00`,
          value
        }));
      })
    );
  }
}