import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkMode$ = new BehaviorSubject<boolean>(false);
  isDarkMode = this.darkMode$.asObservable();

  constructor() {
    // Load saved preference
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') this.enableDarkMode();
  }

  enableDarkMode() {
    document.body.classList.add('dark-theme');
    this.darkMode$.next(true);
    localStorage.setItem('darkMode', 'true');
  }

  disableDarkMode() {
    document.body.classList.remove('dark-theme');
    this.darkMode$.next(false);
    localStorage.setItem('darkMode', 'false');
  }

  toggleDarkMode() {
    if (document.body.classList.contains('dark-theme')) {
      this.disableDarkMode();
    } else {
      this.enableDarkMode();
    }
  }
}