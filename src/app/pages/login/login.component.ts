import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { authService } from '../../services/auth-services/auth.service';
import { LoggedCompany } from '../../interfaces/loggedCompany';
import { LoggingInService } from '../../services/logging-in/logging-in.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isSubmitting = false;
  showPassword = false;

  constructor(
    private _fb: FormBuilder, 
    private _authService: authService, 
    private _loggingInService: LoggingInService,
    private _router: Router) {}

  ngOnInit(): void {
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
      
      let loggedCompany: LoggedCompany = {
        email : this.loginForm.controls["email"].value,
        password : this.loginForm.controls["password"].value 
      }

      // Here you would typically call your authentication service
      this._authService.signIn(loggedCompany).subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          this._loggingInService.setCurrentLoggedInUser(response);
          this._loggingInService.changeLoginStatus(true);
          alert(`Welcome ${response.englishName}`);
          setTimeout(() => {
            this.isSubmitting = false;
            this._router.navigate(['/home']);
          }, 500);
        },
        error: (error) => {
          console.error('Login failed:', error);
          alert("Incorrect email or password");
          this.isSubmitting = false;
        }
      });
      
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
