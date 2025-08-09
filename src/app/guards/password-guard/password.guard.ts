import { inject, Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { ProgressBarService } from '../../services/progress-bar/progress-bar.service';


@Injectable({
  providedIn: 'root'
})
export class passwordGuard implements CanActivate {

  private _progressBarService = inject(ProgressBarService);
  private router = inject(Router);
  private _accountCreationStatus : number;

  constructor() {
    this._accountCreationStatus = 1;
    this._progressBarService.getACStatus().subscribe((status) => {
      this._accountCreationStatus = status;
    });
  }

  canActivate(): boolean {
  
    if(this._accountCreationStatus!=3) {
      this.router.navigate(['/sign-up']);
    }
    return this._accountCreationStatus==3;
  }
}
