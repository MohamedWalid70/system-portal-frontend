import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class OtpService {

  constructor(private _http: HttpClient) { }

  getOtpCode(): Observable<any> {
    return this._http.get(`${environment.baseUrl}/system-portal/otp`);
  }
}
