import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompanyService } from '../../services/company-services/company.service';
import { OtpService } from '../../services/otp-service/otp.service';
import { UserService } from '../../services/user-services/user.service';
import { ShownCompany } from '../../interfaces/company-interfaces/shown-company';
import { shownOtp } from '../../interfaces/otp-interfaces/shown-otp';
import { User } from '../../interfaces/user-interfaces/user';
import { NavbarComponent } from "../../components/navbar/navbar.component";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  activeTable: 'otps' | 'users' | 'companies' = 'otps';
  
  // Sample data - in a real application, this would come from services
  otps: shownOtp[] = [];
  private _otpsArrived: boolean = false;

  users: User[] = [];
  private _usersArrived: boolean = false;

  companies: ShownCompany[] = [];
  private _companiesArrived: boolean = false;

  constructor(
    private _companyService: CompanyService,
    private _otpService: OtpService,
    private _userService: UserService
  ) {}

  ngOnInit(): void {
    // In a real application, you would load data from services here
    this.loadData();
  }

  loadData(): void {
    
    let subscription = this._otpService.getAllOtps().subscribe({
      next: (response) => {
        this.otps = response
        subscription.unsubscribe();
        this._otpsArrived = true;
      },
      error: (error) => {
        console.error('Error loading OTPs:', error); 
        subscription.unsubscribe();
      }
    });
  }

  setActiveTable(table: 'otps' | 'users' | 'companies'): void {
    
    this.activeTable = table;

    if(this.activeTable=='otps' && !this._otpsArrived){
      let subscription = this._otpService.getAllOtps().subscribe({
        next: (response) => {
          this.otps = response
          subscription.unsubscribe();
          this._otpsArrived = true;
        },
        error: (error) => {
          console.error('Error loading OTPs:', error); 
          subscription.unsubscribe();
        }
      });
    }
    else if(this.activeTable=='users' && !this._usersArrived){
      let subscription = this._userService.getAllUsers().subscribe({
        next: (response) => {
          this.users = response
          subscription.unsubscribe();
          this._usersArrived = true;
        },
        error: (error) => {
          console.error('Error loading users:', error); 
          subscription.unsubscribe();
        }
      });
    }
    else if(this.activeTable=='companies' && !this._companiesArrived){
      let subscription = this._companyService.getAllCompanies().subscribe({
        next: (response) => {
          this.companies = response;
          subscription.unsubscribe();
          this._companiesArrived = true;
        },
        error: (error) => {
          console.error('Error loading companies:', error); 
          subscription.unsubscribe();
        }
      });
    }

  }

  getTableData(): any[] {
    switch (this.activeTable) {
      case 'otps':
          return this.otps;
      case 'users':
        return this.users;
      case 'companies':
        return this.companies;
      default:
        return [];
    }
  }

  getTableHeaders(): string[] {
    switch (this.activeTable) {
      case 'otps':
        return ['OTP Value', 'Transmission Time', 'Is Verified', 'Verification Time', 'Time to Expire (seconds)'];
      case 'users':
        return ['Name', 'Email', 'Phone Number'];
      case 'companies':
        return ['English Name', 'Arabic Name', 'Email', 'Phone', 'Email Verification', 'OTP Value', 'Website'];
      default:
        return [];
    }
  }

  getStatusClass(isActive: boolean): string {
    return isActive ? 'status-active' : 'status-inactive';
  }

  getStatusText(isActive: boolean): string {
    return isActive ? 'Active' : 'Inactive';
  }
}
