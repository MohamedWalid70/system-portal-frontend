import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { LoggingInService } from '../../services/logging-in/logging-in.service';


@Injectable({
  providedIn: 'root'
})
export class dashboardGuard implements CanActivate {

  private _loggingService = inject(LoggingInService);
  private router = inject(Router);
  private _isAdminLoggedIn = false;

  constructor() {
    this._loggingService.getCurrentAdminLoginStatus().subscribe((isAdminLoggedIn) => {
      this._isAdminLoggedIn = isAdminLoggedIn;
    });
  }

  canActivate(): boolean {
  
    if(!this._isAdminLoggedIn) {
      this.router.navigate(['/not-found']);
    }
    return this._isAdminLoggedIn;
  }
}
