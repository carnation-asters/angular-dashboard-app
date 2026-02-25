import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { User } from '../../core/models/user.model';
import { ActivityService } from '../../core/services/activity.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: false
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  loginError: string = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private activityService: ActivityService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
  if (this.loginForm.invalid) return;

  const { email, password } = this.loginForm.value;

  this.userService.getUsers().subscribe((users: User[]) => {
    const matchedUser = users.find(u => u.email === email && u.password === password);

    if (matchedUser) {

      const loginActivity = {
    userId: matchedUser.id,
    name: matchedUser.name,
    email: matchedUser.email,
    role: matchedUser.role,
    loginTime: new Date().toISOString()
  };
     this.activityService.recordLogin(loginActivity).subscribe();
      // Store user in localStorage
      localStorage.setItem('currentUser', JSON.stringify(matchedUser));

      // Determine role
      const role = matchedUser.role === 0 ? 'Admin' : 'Customer';
      localStorage.setItem('currentRole', role);

      // Redirect based on role
      if (role === 'Admin') {
        this.router.navigate(['/dashboard/admin']);
      } else {
        this.router.navigate(['/dashboard/customer']);
      }

    } else {
      this.loginError = 'Invalid email or password';
    }
  });
}

}
