import { Routes } from '@angular/router';
import { SignUpComponent } from './pages/sign-up/sign-up.component';
import { PasswordCreationComponent } from './pages/password-creation/password-creation.component';
import { OtpValidationComponent } from './pages/otp-validation/otp-validation.component';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { homeGuard } from './guards/home-guard/home.guard';
import { otpGuard } from './guards/otp-guard/otp.guard';
import { passwordGuard } from './guards/password-guard/password.guard';
import { dashboardGuard } from './guards/dashboard-guard/dashboard.guard';


export const routes: Routes = [
  { 
    path: 'sign-up', 
    title: 'Sign up',
    component: SignUpComponent 
  },
  { 
    path: 'create-password',
    title: 'Create your password',
    component: PasswordCreationComponent, 
    canActivate: [passwordGuard] 
  },
  { 
    path: 'validate-otp', 
    title: 'Enter OTP code', 
    component: OtpValidationComponent, 
    canActivate: [otpGuard] 
  },
  { 
    path: 'login', 
    title: 'Login', 
    component: LoginComponent 
  },
  { 
    path: 'home', 
    title: 'Home', 
    component: HomeComponent, 
    canActivate: [homeGuard] 
  },
  { 
    path: 'dashboard', 
    title: 'Admin Dashboard', 
    component: DashboardComponent,
    canActivate: [dashboardGuard]
  },
  { 
    path: '', 
    redirectTo: '/sign-up', 
    pathMatch: 'full' 
  },
  { 
    path: 'admin-login', 
    title: 'Login as admin', 
    component: LoginComponent,
    
  },
  { 
    path: '**', 
    component: NotFoundComponent }
];
