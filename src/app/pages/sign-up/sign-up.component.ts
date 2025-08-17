import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { CompanyService } from '../../services/company-services/company.service';
import { RouterLink } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProgressBarService } from '../../services/progress-bar/progress-bar.service';
import { Router } from '@angular/router';
import { Company } from '../../interfaces/company-interfaces/company';

@Component({
  selector: 'app-sign-up',
  imports: [CommonModule, ReactiveFormsModule, FooterComponent, RouterLink],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUpComponent implements OnInit {

  signUpForm!: FormGroup;
  isSubmitting = false;
  selectedLogoPreview: string | null = null;

  constructor(
    private _fb: FormBuilder,
    private _companyService: CompanyService,
    private _progressBarService: ProgressBarService,
    private _router: Router,
  ) {}

  ngOnInit(): void {
    this._progressBarService.advanceProgress(1);
    this._progressBarService.setACStatus(1);
    this.initForm();
  }

  private initForm(): void {
    this.signUpForm = this._fb.group({
      companyArabicName: [, [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      companyEnglishName: [, [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      emailAddress: [, [Validators.required, Validators.email]],
      phoneNumber: [, [Validators.pattern(/^[0-9]{10,15}$/)]],
      websiteUrl: [, [Validators.pattern(/^https?:\/\/.+/)]],
      companyLogo: [null]
    });
  }

  onSubmit(): void {
    if (this.signUpForm.valid) {
      this.isSubmitting = true;
      console.log('Form submitted:', this.signUpForm.value);

      let logoFile : File | null = this.signUpForm.controls['companyLogo'].value as File;

      let companyInfo: Company = {
        arabicName : this.signUpForm.controls['companyArabicName'].value,
        englishName: this.signUpForm.get("companyEnglishName")?.value,
        email: this.signUpForm.controls['emailAddress'].value,
        phoneNumber: this.signUpForm.controls['phoneNumber'].value,
        websiteUrl: this.signUpForm.controls['websiteUrl'].value,
        logoContentType: logoFile?.type,
        logoFileName: logoFile?.name,
        password: '',
        otpId: ''
      }

      if(logoFile!=null){

        let formData : FormData = new FormData();

        formData.append('logoFile', logoFile);

        let subscription = this._companyService.uploadCompanyLogo(formData).subscribe({
            next: (response) => {
                companyInfo.logoPath = response.logoPath
                this._companyService.addCompanyInfo(companyInfo);
                console.log(companyInfo);
                this.isSubmitting = false;
                this._progressBarService.setACStatus(2);
                this._router.navigate(['/validate-otp'])
                subscription.unsubscribe();
            },
            error: (response) => {
              console.log(response);
              alert("Error with the uploaded file");
              this.isSubmitting = false;
              subscription.unsubscribe();
            }
        })
      }
      else{
        this._companyService.addCompanyInfo(companyInfo);
        this.isSubmitting = false;
        this._progressBarService.setACStatus(2);
        this._router.navigate(['/validate-otp'])
      }

    } 
    else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.signUpForm.controls).forEach(key => {
      const control = this.signUpForm.get(key);
      control?.markAsTouched();
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.signUpForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.signUpForm.get(fieldName);
    if (field && field.errors) {
      if (field.errors['required']) {
        return 'This field is required';
      }
      if (field.errors['email']) {
        return 'Please enter a valid email address';
      }
      if (field.errors['minlength']) {
        return `Minimum length is ${field.errors['minlength'].requiredLength} characters`;
      }
      if (field.errors['maxlength']) {
        return `Maximum length is ${field.errors['maxlength'].requiredLength} characters`;
      }
      if (field.errors['pattern']) {
        if (fieldName === 'phoneNumber') {
          return 'Please enter a valid phone number (10-15 digits)';
        }
        if (fieldName === 'websiteUrl') {
          return 'Please enter a valid URL starting with http:// or https://';
        }
      }
    }
    return '';
  }

  onFileSelected(event: any): void {
    const file : File = event.target.files[0];
    if (file) {
      // Validate file type and size
      const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
      const maxSize = 5 * 1024 * 1024; // 5MB
      
      if (!allowedTypes.includes(file.type)) {
        alert('Please select a valid image file (JPEG, PNG, or GIF)');
        event.target.value = '';
        return;
      }
      
      if (file.size > maxSize) {
        alert('File size must be less than 5MB');
        event.target.value = '';
        return;
      }
      
      // Create preview URL for the image
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedLogoPreview = e.target.result;
      };
      reader.readAsDataURL(file);
      
      this.signUpForm.patchValue({
        companyLogo: file
      });
    }
  }

  removeLogo(): void {
    this.selectedLogoPreview = null;
    this.signUpForm.patchValue({
      companyLogo: null
    });
    // Reset the file input
    const fileInput = document.getElementById('company-logo') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }
}
