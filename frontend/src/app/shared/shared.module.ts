import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LogoutButtonComponent } from './components/logout-button/logout-button.component';
import { MatButtonModule } from '@angular/material/button';
import { DarkModeButtonComponent } from './components/dark-mode-button/dark-mode-button.component';
import { MatIconModule } from '@angular/material/icon';



@NgModule({
  declarations: [
    LogoutButtonComponent,
    DarkModeButtonComponent
  ],
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule
  ],
  exports: [
    LogoutButtonComponent,
    DarkModeButtonComponent 
  ]
})
export class SharedModule { }
