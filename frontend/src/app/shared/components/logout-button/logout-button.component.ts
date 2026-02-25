import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-logout-button',
  templateUrl: './logout-button.component.html',
  styleUrls: ['./logout-button.component.css'],
  standalone: false
})
export class LogoutButtonComponent {

  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentRole');
    this.router.navigate(['/login']);
  }
}