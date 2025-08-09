import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Company } from '../../interfaces/company';
import { environment } from '../../../environments/environment.development';
import { LoggedCompany } from '../../interfaces/loggedCompany';
import { BehaviorSubject } from 'rxjs'; 
import { CurrentCompany } from '../../interfaces/currentCompany';

@Injectable({
  providedIn: 'root'
})
export class authService {

  private _companyInfo = new BehaviorSubject<Company>({

    arabicName: '',
    englishName: '',
    email: '',
    logoFile: undefined,
    password: '',
    phoneNumber: undefined,
    websiteUrl: undefined

  });


  constructor(private _http: HttpClient) {}

  signIn(company: LoggedCompany) : Observable<CurrentCompany>{
    return this._http.post<any>(`${environment.baseUrl}/system-portal/auth`, company)
  }

}
