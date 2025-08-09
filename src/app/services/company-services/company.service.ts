import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Company } from '../../interfaces/company';
import { environment } from '../../../environments/environment.development';
import { LoggedCompany } from '../../interfaces/loggedCompany';
import { BehaviorSubject } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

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

  registerCompany(companyData: FormData): Observable<any> {
    // Simulate API call for company registration
    // In a real application, this would make an HTTP POST request to your backend
    return this._http.post<any>(`${environment.baseUrl}/system-portal/company/new`, companyData)  
  }

  addCompanyInfo(company: Company){
    this._companyInfo.next(company);
  }

  getCurrentCompanyInfo() : Observable<Company> {
    return this._companyInfo.asObservable();
  }

  getCompanyLogo(id : number) : Observable<any>{
    return this._http.get<any>(`${environment.baseUrl}/system-portal/company/logo/${id}`, 
      { responseType: 'blob' as 'json', observe: 'response' }
    );
  }

}
