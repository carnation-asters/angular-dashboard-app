import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { LoginActivity } from '../models/login-activity.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ActivityService {

  private apiUrl = `${environment.apiUrl}/loginActivities`;

  constructor(private http: HttpClient) {}

  recordLogin(activity: LoginActivity): Observable<LoginActivity> {
    return this.http.post<LoginActivity>(this.apiUrl, activity);
  }

  // activity.service.ts
getRecentLogins(userId?: number): Observable<LoginActivity[]> {
  let url = this.apiUrl;
  if (userId) {
    // Append query param to filter by userId
    url += `?userId=${userId}`;
  }
  return this.http.get<LoginActivity[]>(url);
}



}
