import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Company } from '../../interfaces/company-interfaces/company';
import { environment } from '../../../environments/environment.development';
import { BehaviorSubject } from 'rxjs'; 
import { PathContainer } from '../../interfaces/company-interfaces/pathContainer';
import { ShownCompany } from '../../interfaces/company-interfaces/shown-company';
import { UpdatedCompany } from '../../interfaces/company-interfaces/updated-company';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  private _companyInfo = new BehaviorSubject<Company>({

    arabicName: '',
    englishName: '',
    email: '',
    password: '',
    otpId: ''
  });


  constructor(private _http: HttpClient) {}


  addCompanyInfo(company: Company){
    this._companyInfo.next(company);
  }

  getCurrentCompanyInfo() : Observable<Company> {
    return this._companyInfo.asObservable();
  }

  uploadCompanyLogo(formInfo: FormData): Observable<PathContainer>{
    return this._http.post<any>(`${environment.baseUrl}/system-portal/companies/logo`, formInfo);
  }

  registerCompany(companyData: Company): Observable<any> {
    return this._http.post<any>(`${environment.baseUrl}/system-portal/companies/new`, companyData)  
  }

  getCompanyLogo(id : number) : Observable<any>{
    return this._http.get<any>(`${environment.baseUrl}/system-portal/companies/logo/${id}`, 
      { responseType: 'blob' as 'json', observe: 'response' }
    );
  }

  getAllCompanies(): Observable<ShownCompany[]>{
    return this._http.get<any>(`${environment.baseUrl}/system-portal/companies/all`);
  }

  unregisterCompany(id: number): Observable<void>{
    return this._http.delete<void>(`${environment.baseUrl}/system-portal/companies/${id}`);
  }

  updateCompany(company: UpdatedCompany): Observable<ShownCompany>{
    return this._http.patch<ShownCompany>(`${environment.baseUrl}/system-portal/companies`, company)
  }

  getCompanyById(id: number): Observable<ShownCompany>{
    return this._http.get<ShownCompany>(`${environment.baseUrl}/system-portal/companies/${id}`)    
  }
}
