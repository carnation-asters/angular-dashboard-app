import { Injectable } from '@angular/core';
import {
  CanActivate,
  CanActivateChild,
  ActivatedRouteSnapshot,
  Router,
  RouterStateSnapshot
} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanActivateChild {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.checkAccess(route);
  }

  canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.checkAccess(route);
  }

  private checkAccess(route: ActivatedRouteSnapshot): boolean {

  const currentUser = localStorage.getItem('currentUser');

  if (!currentUser) {
    this.router.navigate(['/login']);
    return false;
  }

  const parsedUser = JSON.parse(currentUser);
  const userRole = parsedUser.role === 0 ? 'Admin' : 'Customer';

  const requiredRoles = route.data['roles'];

  // 👇 ADD LOGS RIGHT HERE
  console.log('User role:', userRole);
  console.log('Required roles:', requiredRoles);

  if (requiredRoles && !requiredRoles.includes(userRole)) {
    this.router.navigate(['/unauthorized']);
    return false;
  }

  return true;
}
}