import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { Otp } from '../../interfaces/otp-interfaces/otp';
import { shownOtp } from '../../interfaces/otp-interfaces/shown-otp';
import { SentOtp } from '../../interfaces/otp-interfaces/sent-otp';

@Injectable({
  providedIn: 'root'
})
export class OtpService {

  private _currentOtp: BehaviorSubject<Otp> = new BehaviorSubject<Otp>({
    id: '0',
    timeToExpireInSeconds: 60,
    value: 20
  });

  constructor(private _http: HttpClient) { }

  getOtpCode(): Observable<Otp> {
    return this._http.get<any>(`${environment.baseUrl}/system-portal/otps`);
  }

  verifyOtpCode(otp: SentOtp): Observable<any> {
    return this._http.post<any>(`${environment.baseUrl}/system-portal/otps/verification`,otp)
  }

  getAllOtps(): Observable<shownOtp[]>{
    return this._http.get<any>(`${environment.baseUrl}/system-portal/otps/all`);
  }

  setCurrentOtp(otp: Otp): void{
    this._currentOtp.next(otp);
  }

  getCurrentOtp(): Observable<Otp>{
    return this._currentOtp.asObservable();
  }
}
