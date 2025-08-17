import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { LoggedUser } from '../../interfaces/auth-interfaces/logging-user';
import { CurrentCompany } from '../../interfaces/company-interfaces/current-company';
import { User } from '../../interfaces/user-interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class authService {

  constructor(private _http: HttpClient) {}

  signIn(company: LoggedUser) : Observable<CurrentCompany>{
    return this._http.post<any>(`${environment.baseUrl}/system-portal/auth/company`, company);
  }

  adminSignIn(user: LoggedUser): Observable<User>{
    return this._http.post<any>(`${environment.baseUrl}/system-portal/auth/admin`, user);
  }

}
