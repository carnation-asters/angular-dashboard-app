import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, tap } from 'rxjs';
import { User } from '../models/user.model';
import { AdminType } from '../../core/models/admintype.enum';
import { Role } from '../../core/models/role.enum';
import { switchMap } from 'rxjs/operators';

export interface UserActivity {
  action: 'Add' | 'Edit' | 'Delete';
  user: string;       // name or email of affected user
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'http://localhost:3000/users';

  public activity$ = new Subject<UserActivity>();

  constructor(private http: HttpClient) {}

  // Get all users
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl);
  }

  // Get user by ID
  getUserById(id: string): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${id}`);
  }

   // add
addUser(user: Omit<User, 'id'>): Observable<User> {
  // Ensure AdminType
  if (user.role === Role.Admin && !user.adminType) {
    user.adminType = AdminType.Normal;
  }

  // Generate string ID based on max numeric value of existing IDs
  return this.getUsers().pipe(
    switchMap(users => {
      // Convert string IDs to numbers safely
      const numericIds = users.map(u => Number(u.id)).filter(n => !isNaN(n));
      const maxId = numericIds.length ? Math.max(...numericIds) : 0;

      const newUser: User = { ...user, id: String(maxId + 1) };

      return this.http.post<User>(this.baseUrl, newUser).pipe(
        tap(createdUser => {
          this.activity$.next({
            action: 'Add',
            user: createdUser.name,
            timestamp: new Date()
          });
        })
      );
    })
  );
}

  // Update user
  // Updated updateUser method
updateUser(id: string, user: Partial<User>): Observable<User> {
  return this.getUserById(id).pipe(
    switchMap(existingUser => {
      const updatedUser: User = { ...existingUser, ...user }; // merge changes
      return this.http.put<User>(`${this.baseUrl}/${id}`, updatedUser).pipe(
        tap(updated => {
          this.activity$.next({
            action: 'Edit',
            user: updated.name,
            timestamp: new Date()
          });
        })
      );
    })
  );
}

  // Delete user: only Supervisor Admins
  deleteUser(id: string, currentUser: User): Observable<void> {
    if (currentUser.role !== Role.Admin || currentUser.adminType !== AdminType.Supervisor) {
      return new Observable<void>(observer => {
        observer.error(new Error('Only Supervisor admins can delete users.'));
      });
    }

    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      tap(() => {
        this.activity$.next({
          action: 'Delete',
          user: `User ID ${id}`,
          timestamp: new Date()
        });
      })
    );
  }
}