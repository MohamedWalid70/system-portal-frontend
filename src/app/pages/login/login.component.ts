import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { authService } from '../../services/auth-services/auth.service';
import { LoggedUser } from '../../interfaces/auth-interfaces/logging-user';
import { LoggingInService } from '../../services/logging-in/logging-in.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isSubmitting: boolean = false;
  showPassword: boolean = false;
  heading: string = "Login to your account"

  constructor(
    private _fb: FormBuilder, 
    private _authService: authService, 
    private _loggingInService: LoggingInService,
    private _router: Router) {}

  ngOnInit(): void {
    if(window.location.pathname=="/admin-login"){
      this.heading = "Login as admin";
    }
    else{
      this.heading = "Login to your account";
    }
    this.initForm();
  }

  private initForm(): void {
    this.loginForm = this._fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isSubmitting = true;
      console.log('Login form submitted:', this.loginForm.value);
      
      let LoggedUser: LoggedUser = {
        email : this.loginForm.controls["email"].value,
        password : this.loginForm.controls["password"].value 
      }

      if(window.location.pathname == "/admin-login"){
        this._authService.adminSignIn(LoggedUser).subscribe({

          next: (response) => {
              
            this._loggingInService.setCurrentLoggedInUser(response);
            this._loggingInService.changeLoginStatus(true);
            this._loggingInService.setCurrentAdminLoginStatus(true);
            
            alert(`Welcome ${response.englishName}`);
            this.isSubmitting = false;

            this._router.navigate(['/dashboard']);
          },
          error: (error) => {
            console.log('login failed',error);
            alert("Incorrect email or password");
            this.isSubmitting = false;
          }
        })
      }
      else{
        this._authService.signIn(LoggedUser).subscribe({
          next: (response) => {
            console.log('Login successful:', response);
            this._loggingInService.setCurrentLoggedInCompany(response);
            this._loggingInService.changeLoginStatus(true);
            alert(`Welcome ${response.englishName}`);
            this.isSubmitting = false;
            
            this._router.navigate(['/home']);
          },
          error: (error) => {
            console.error('Login failed:', error);
            alert("Incorrect email or password");
            this.isSubmitting = false;
          }
        });
      }
      
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field && field.errors) {
      if (field.errors['required']) {
        return 'This field is required';
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return `Password must be at least ${field.errors['minlength'].requiredLength} characters`;
      }
    }
    return '';
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
