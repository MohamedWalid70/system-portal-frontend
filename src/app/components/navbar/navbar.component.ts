import { Component } from '@angular/core';
import { LoggingInService } from '../../services/logging-in/logging-in.service';
import { Router } from '@angular/router';
import { User } from '../../interfaces/user-interfaces/user';
import { CompanyService } from '../../services/company-services/company.service';
import { CurrentCompany } from '../../interfaces/company-interfaces/current-company';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  currentUser: User = {email: '', englishName: '', phoneNumber: '', id: 0};
  imageUrl: string = ''
  currentLoggedCompany: CurrentCompany = {arabicName: '', email: '', englishName: '', id:0}
  isAdminLogged: boolean = false

  constructor(private _loginServices: LoggingInService, 
    private _router: Router, 
    private _companyServices: CompanyService) {  }

  ngOnInit(){

    let subscription = this._loginServices.getCurrentAdminLoginStatus().subscribe(status => {
      this.isAdminLogged = status;
      if(!status){
        let clcSubscription = this._loginServices.getCurrentLoggedInCompany().subscribe(clc => 
          {
            this.currentLoggedCompany = clc;
            let logoSubscription = this._companyServices.getCompanyLogo(this.currentLoggedCompany.id).
            subscribe(response => {
              // console.log('hello mr file',file.body);
              if(response.body!=null && response.body!=undefined){
                this.imageUrl = URL.createObjectURL(response.body);
              }
              subscription.unsubscribe();
              logoSubscription.unsubscribe();
              clcSubscription.unsubscribe();
             });
          })

      }
      else{
        let currentUserSubscription = this._loginServices.getCurrentLoggedInUser().subscribe(user => 
          {
            this.currentUser = user;
            currentUserSubscription.unsubscribe();
        });
      }
    })
  }

  logout(){
    if(this.isAdminLogged){
      this._loginServices.changeLoginStatus(false);
      this._loginServices.setCurrentAdminLoginStatus(false);
      this._loginServices.setCurrentLoggedInUser({email: '', id: 0, englishName: '', phoneNumber: ''})
      this._router.navigate(['/admin-login']);
    }
    else{
      this._loginServices.changeLoginStatus(false);
      this._loginServices.setCurrentLoggedInCompany({email: '', id: 0, englishName: '', phoneNumber: '', arabicName:''})
      this._router.navigate(['/login']);
    }
  }
}
