import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LoggingInService } from '../../services/logging-in/logging-in.service';
import { CurrentCompany } from '../../interfaces/currentCompany';
import { CompanyService } from '../../services/company-services/company.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  currentLoggedInUserCompany? : CurrentCompany;
  imageUrl : string;

  constructor(private _logginInServices: LoggingInService, private _companyService: CompanyService){
    this.imageUrl = "";
  }

  ngOnInit(){
    this._logginInServices.getCurrentLoggedInUser().subscribe(
      clu => {
        this.currentLoggedInUserCompany = clu;
        this._companyService.getCompanyLogo(this.currentLoggedInUserCompany.id).
        subscribe(response => {
          // console.log('hello mr file',file.body);
          this.imageUrl = URL.createObjectURL(response.body);
         });
      });
  }

  logout(){
    this._logginInServices.changeLoginStatus(false);
  }

}
