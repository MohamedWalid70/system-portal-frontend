import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { User } from '../../interfaces/user-interfaces/user';
import { environment } from '../../../environments/environment.development';
import { UpdatedUser } from '../../interfaces/user-interfaces/updated-user';
import { SignedUpUser } from '../../interfaces/user-interfaces/signed-up-user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private _http: HttpClient) {}

  // Get all users
  getAllUsers(): Observable<User[]> {
    return this._http.get<any>(`${environment.baseUrl}/system-portal/users/all-users-except-companies`);
  }

  // id: company id
  getAllCompanyEmployees(id: number): Observable<User[]> {
    return this._http.get<any>(`${environment.baseUrl}/system-portal/users/all-company-employees/${id}`);
  }

  // Get user by email
  getUserById(id: number): Observable<User> {
    return this._http.get<User>(`${environment.baseUrl}/system-portal/users/${id}`);
  }

  // Create new user
  addUser(user: SignedUpUser): Observable<any> {
    return this._http.post<any>(`${environment.baseUrl}/system-portal/users/new`, user);
  }

  // Update user
  updateUser(user: UpdatedUser): Observable<User> {
    return this._http.patch<User>(`${environment.baseUrl}/system-portal/users`, user);
  }

  // Delete user
  deleteUser(id: number): Observable<any> {
    return this._http.delete<any>(`${environment.baseUrl}/system-portal/users/${id}`);
  }
}
