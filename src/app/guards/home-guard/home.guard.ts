import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { LoggingInService } from '../../services/logging-in/logging-in.service';


@Injectable({
  providedIn: 'root'
})
export class homeGuard implements CanActivate {

  private _loggingService = inject(LoggingInService);
  private router = inject(Router);
  private _isUserLoggedIn = false;

  constructor() {
    this._loggingService.getLoginStatus().subscribe((isUserLoggedIn) => {
      this._isUserLoggedIn = isUserLoggedIn;
    });
  }

  canActivate(): boolean {
  
    if(!this._isUserLoggedIn) {
      this.router.navigate(['/login']);
    }
    return this._isUserLoggedIn;
  }
}
