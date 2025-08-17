import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CurrentCompany } from '../../interfaces/company-interfaces/current-company';
import { User } from '../../interfaces/user-interfaces/user';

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

  private _currentLoggedInUser = new BehaviorSubject<User>({
    email: "",
    id: 0,
    englishName: "",
    phoneNumber: ""
  })


  private _isAdminLoggedIn = new BehaviorSubject<boolean>(false);

  constructor() { }

  changeLoginStatus(status: boolean) : void{
    this._loggedIn.next(status);
  }

  getLoginStatus():Observable<boolean>{
    return this._loggedIn.asObservable();
  }

  setCurrentLoggedInCompany(currentCompany: CurrentCompany) : void{
    this._currentLoggedInCompany.next(currentCompany)
  }

  getCurrentLoggedInCompany(): Observable<CurrentCompany>{
    return this._currentLoggedInCompany.asObservable();
  }


  getCurrentAdminLoginStatus(): Observable<boolean>{
    return this._isAdminLoggedIn.asObservable();
  }

  setCurrentAdminLoginStatus(ads: boolean): void{
    this._isAdminLoggedIn.next(ads);
  }

  getCurrentLoggedInUser(): Observable<User> {
    return this._currentLoggedInUser.asObservable();
  }

  setCurrentLoggedInUser(currentUser: User): void {
    this._currentLoggedInUser.next(currentUser);
  }

}
