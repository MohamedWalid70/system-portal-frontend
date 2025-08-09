import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProgressBarService } from '../../services/progress-bar/progress-bar.service';
import { Company } from '../../interfaces/company';
import { CompanyService } from '../../services/company-services/company.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-password-creation',
  imports: [CommonModule, FormsModule, FooterComponent],
  templateUrl: './password-creation.component.html',
  styleUrl: './password-creation.component.css'
})
export class PasswordCreationComponent {
  
  password = '';
  confirmPassword = '';
  showPassword = false;
  showConfirmPassword = false;
  isSubmitting = false;

  constructor(
    private _progressBarService : ProgressBarService,
    private _companyService : CompanyService,
    private _router: Router
  ){}

  ngOnInit(){
    this._progressBarService.advanceProgress(3);
  }

  // Validation methods
  isPasswordInvalid(): boolean {
    return this.password.length > 0 && !this.isPasswordValid();
  }

  isPasswordValid(): boolean {
    return this.password.length >= 6 && 
           /[A-Z]/.test(this.password) && 
           /\d/.test(this.password) && 
           /[@$!%*?&]/.test(this.password);
  }

  isConfirmPasswordInvalid(): boolean {
    return this.confirmPassword.length > 0 && this.password !== this.confirmPassword;
  }

  getPasswordError(): string {
    if (this.password.length === 0) return '';
    if (this.password.length < 6) return 'Password must be at least 6 characters';
    if (!/[A-Z]/.test(this.password)) return 'Password must contain at least one uppercase letter';
    if (!/\d/.test(this.password)) return 'Password must contain at least one number';
    if (!/[@$!%*?&]/.test(this.password)) return 'Password must contain at least one special character (@$!%*?&)';
    return '';
  }

  getConfirmPasswordError(): string {
    if (this.confirmPassword.length === 0) return '';
    if (this.password !== this.confirmPassword) return 'Passwords do not match';
    return '';
  }

  // Password requirement check methods
  hasMinLength(): boolean {
    return this.password.length >= 6;
  }

  hasUppercase(): boolean {
    return /[A-Z]/.test(this.password);
  }

  hasNumber(): boolean {
    return /\d/.test(this.password);
  }

  hasSpecialChar(): boolean {
    return /[@$!%*?&]/.test(this.password);
  }

  // Get password strength indicator
  getPasswordStrength(): string {
    if (!this.password) return '';
    
    let strength = 0;
    if (this.password.length >= 6) strength+=2;
    if (/[A-Z]/.test(this.password)) strength++;
    if (/\d/.test(this.password)) strength++;
    if (/[@$!%*?&]/.test(this.password)) strength++;
    
    if (strength < 3) return 'weak';
    if (strength < 5) return 'medium';
    return 'strong';
  }

  togglePasswordVisibility(field: 'password' | 'confirmPassword'): void {
    if (field === 'password') {
      this.showPassword = !this.showPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  onSubmit(): void {
    if (this.isPasswordValid() && this.password === this.confirmPassword) {
      this.isSubmitting = true;
      console.log('Password creation form submitted:', { password: this.password, confirmPassword: this.confirmPassword });
      
      let previousCompanyInfo:Company;
      
      this._companyService.getCurrentCompanyInfo().subscribe(compInfo => {
        previousCompanyInfo = compInfo;

        previousCompanyInfo.password = this.password;

        let formData : FormData = new FormData();

        // if(previousCompanyInfo.logoFile)
        //   formData.append('logoFile', previousCompanyInfo.logoFile);

        formData.append('arabicName', previousCompanyInfo.arabicName)
        formData.append('englishName', previousCompanyInfo.englishName)
        formData.append('email', previousCompanyInfo.email)
        formData.append('password', previousCompanyInfo.password)
        if(previousCompanyInfo.logoFile)
          formData.append('logoFile', previousCompanyInfo.logoFile)

        if(previousCompanyInfo.websiteUrl)
          formData.append('websiteUrl',previousCompanyInfo.websiteUrl)

        if(previousCompanyInfo.phoneNumber)
          formData.append('phoneNumber',previousCompanyInfo.phoneNumber)

        let subsctiption = this._companyService.registerCompany(formData).subscribe({
          
          next: (response) => {
            console.log(response);
            setTimeout(() => {
              alert("Account has been created successfully");
              this._router.navigate(['/login']);
            }, 2000);
          },
          error: (response) => {
            console.log(response, previousCompanyInfo);
            alert("Please, follow the known rules to create an account");
            subsctiption.unsubscribe();

          }
        });
      });

      this.isSubmitting = false;

    }
  }
}
