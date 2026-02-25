import { Component } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'darkmodebutton',
  templateUrl: './dark-mode-button.component.html',
  styleUrls: ['./dark-mode-button.component.css'],
  standalone:false
})
export class DarkModeButtonComponent {
  constructor(public themeService: ThemeService) {}

  toggle() {
    this.themeService.toggleDarkMode();
  }
}