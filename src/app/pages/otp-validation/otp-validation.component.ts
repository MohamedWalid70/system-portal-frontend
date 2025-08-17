import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProgressBarService } from '../../services/progress-bar/progress-bar.service';
import { Router } from '@angular/router';
import { OtpService } from '../../services/otp-service/otp.service';
import { Otp } from '../../interfaces/otp-interfaces/otp';

@Component({
  selector: 'app-otp-validation',
  imports: [CommonModule, FormsModule, FooterComponent],
  templateUrl: './otp-validation.component.html',
  styleUrl: './otp-validation.component.css'
})
export class OtpValidationComponent {

  otp : string = "";
  receivedOtp: Otp= {id:'', timeToExpireInSeconds:60, value:0};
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
    let subscription = this._otpService.getOtpCode().subscribe(rotp => 
      {
        this.receivedOtp = rotp;
        subscription.unsubscribe();
      });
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
    
      console.log('Resending OTP...');
      let subscription = this._otpService.getOtpCode().subscribe(
        rotp => {
          this.receivedOtp=rotp
          this.resendCountdown = this.receivedOtp.timeToExpireInSeconds
          this.resendAttempts++;

          // Start countdown
          const countdownInterval = setInterval(() => {
            this.resendCountdown--;
            if (this.resendCountdown <= 0) {
              clearInterval(countdownInterval);
            }
          }, 1000);
          subscription.unsubscribe();
        });
    }
  }

  onSubmit(): void {
    if (this.isOtpValid()) {
      this.isSubmitting = true;
      console.log('OTP validation form submitted:', { otp: this.otp });
      
      if(this.receivedOtp?.value != Number(this.otp)){
        alert("Incorrect OTP Code!");
        this.isSubmitting = false;
        return;
      }

      let subscription = this._otpService.verifyOtpCode({id: this.receivedOtp.id}).subscribe({
          
        next: (response) => {
          this.isSubmitting = false;
          this._progressBarService.setACStatus(3);
          this._otpService.setCurrentOtp(this.receivedOtp);
          this._router.navigate(['/create-password']);
          subscription.unsubscribe();
        },
        error: (response) => {
          console.log(response);
          alert("The OTP code is expired");
          this.isSubmitting = false;
          subscription.unsubscribe();
        }
      })
    }
  }
}
