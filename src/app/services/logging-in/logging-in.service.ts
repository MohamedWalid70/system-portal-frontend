import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CurrentCompany } from '../../interfaces/currentCompany';

@Injectable({
  providedIn: 'root'
})
export class LoggingInService {

  private _loggedIn = new BehaviorSubject<boolean>(false);
  private _currentLoggedInCompany = new BehaviorSubject<CurrentCompany>(
    {
    arabicName: "",
    email: "",
    englishName: "",
    id: 0
  });

  constructor() { }

  changeLoginStatus(status: boolean) : void{
    this._loggedIn.next(status);
  }

  getLoginStatus():Observable<boolean>{
    return this._loggedIn.asObservable();
  }

  setCurrentLoggedInUser(currentCompany: CurrentCompany) : void{
    this._currentLoggedInCompany.next(currentCompany)
  }

  getCurrentLoggedInUser(): Observable<CurrentCompany>{
    return this._currentLoggedInCompany.asObservable();
  }

}
