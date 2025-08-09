import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProgressBarService } from '../../services/progress-bar/progress-bar.service';
import { Router } from '@angular/router';
import { OtpService } from '../../services/otp-service/otp.service';

@Component({
  selector: 'app-otp-validation',
  imports: [CommonModule, FormsModule, FooterComponent],
  templateUrl: './otp-validation.component.html',
  styleUrl: './otp-validation.component.css'
})
export class OtpValidationComponent {

  otp : string = "";
  receivedOtpCode: number=0;
  isSubmitting = false;
  resendCountdown : number = 0;
  maxResendAttempts : number = 3;
  resendAttempts : number = 0;

  constructor(
    private _progressBarService : ProgressBarService, 
    private _router: Router, 
    private _otpService : OtpService){}

  ngOnInit(){
    this._progressBarService.advanceProgress(2);
    this._otpService.getOtpCode().subscribe(rotp => this.receivedOtpCode=rotp);
  }

  // Validation methods
  isOtpInvalid(): boolean {
    return this.otp.length > 0 && !this.isOtpValid();
  }

  isOtpValid(): boolean {
    return this.otp.length === 6 && /^\d{6}$/.test(this.otp);
  }

  getOtpError(): string {
    if (this.otp.length === 0) return '';
    if (this.otp.length < 6) return 'OTP must be 6 digits';
    if (this.otp.length > 6) return 'OTP cannot be more than 6 digits';
    if (!/^\d{6}$/.test(this.otp)) return 'OTP must contain only numbers';
    return '';
  }

  canResendOtp(): boolean {
    return this.resendCountdown === 0 && this.resendAttempts < this.maxResendAttempts;
  }

  getResendText(): string {
    if (this.resendAttempts >= this.maxResendAttempts) {
      return 'Maximum resend attempts reached';
    }
    if (this.resendCountdown > 0) {
      return `Resend in ${this.resendCountdown}s`;
    }
    return 'Resend OTP';
  }

  resendOtp(): void {
    if (this.canResendOtp()) {
      
      this.resendAttempts++;
      this.resendCountdown = 60; // 60 seconds countdown
      
      this._otpService.getOtpCode().subscribe(rotp => this.receivedOtpCode=rotp);

      // Start countdown
      const countdownInterval = setInterval(() => {
        this.resendCountdown--;
        if (this.resendCountdown <= 0) {
          clearInterval(countdownInterval);
        }
      }, 1000);

      console.log('Resending OTP...');
      // Here you would typically call your service to resend OTP
      // this.authService.resendOtp().subscribe({
      //   next: (response) => {
      //     console.log('OTP resent successfully');
      //   },
      //   error: (error) => {
      //     console.error('Failed to resend OTP:', error);
      //   }
      // });
    }
  }

  onSubmit(): void {
    if (this.isOtpValid()) {
      this.isSubmitting = true;
      console.log('OTP validation form submitted:', { otp: this.otp });
      
      // For now, just simulate a delay
      if(this.receivedOtpCode != Number(this.otp)){
        alert("Incorrect OTP Code!");
        this.isSubmitting = false;
        return;
      }

      setTimeout(() => {
        this.isSubmitting = false;
        this._progressBarService.setACStatus(3);
        this._router.navigate(['/create-password']);
      }, 500);
    }
  }
}
