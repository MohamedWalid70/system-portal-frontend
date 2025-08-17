import { Component } from '@angular/core';
import { LoggingInService } from '../../services/logging-in/logging-in.service';
import { CurrentCompany } from '../../interfaces/company-interfaces/current-company';
import { NavbarComponent } from "../../components/navbar/navbar.component";
import { User } from '../../interfaces/user-interfaces/user';
import { UserService } from '../../services/user-services/user.service';
import { UserModalComponent } from "../../components/user-modal/user-modal.component";
import { UpdatedUser } from '../../interfaces/user-interfaces/updated-user';
import { SignedUpUser } from '../../interfaces/user-interfaces/signed-up-user';

@Component({
  selector: 'app-home',
  imports: [NavbarComponent, UserModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  currentLoggedInUserCompany : CurrentCompany;
  imageUrl : string;
  users: User[] = [];
  userHeaders: string[];
  isModalOpen: boolean = false;
  isEditMode: boolean = false;
  userToEdit: UpdatedUser;

  constructor(
    private _userService: UserService,
    private _logginInServices: LoggingInService
  ) {
    this.imageUrl = '';
    this.userHeaders = ['Name', 'Email', 'Phone Number','',''],
    this.currentLoggedInUserCompany = {
      arabicName: '',
      email: '',
      englishName: '',
      id: 0
    }
    this.userToEdit = {email : '', id: 0, name: '', password: ''}
  }

  ngOnInit(){
    let subscription = this._logginInServices.getCurrentLoggedInCompany().subscribe(
      clu => {
        this.currentLoggedInUserCompany = clu;
        this.loadData();
        //subscription.unsubscribe();
      });
  }


  loadData(): void {
    
    let companyEmpSubscription = this._userService.getAllCompanyEmployees(this.currentLoggedInUserCompany.id).subscribe({
      next: (response) => {
        this.users = response
        companyEmpSubscription.unsubscribe();
      },
      error: (error) => {
        console.error('Error loading users:', error); 
        companyEmpSubscription.unsubscribe();
      }
    });
  }

  closeModal() {
    this.isModalOpen = false;
    this.userToEdit = {email : '', id: 0, name: '', password: ''};
  }

  addUser() {
    this.isEditMode = false;
    this.isModalOpen = true;
  }
  
  editUser(user: User) {
    this.userToEdit ={
      id: user.id,
      name: user.englishName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      password: ""
    }
    this.isEditMode = true;
    this.isModalOpen = true;
  }

deleteUser(user: User) {
  if (confirm(`Are you sure you want to delete ${user.englishName}?`)) { 

    this._userService.deleteUser(user.id).subscribe({
      next: (response) => {
          alert("Selected account has been deleted successfully");
          this.users = this.users.filter(u => u.id !== user.id);
      },
      error: (error) => {
        alert("Error occurred while deleting the user account\nTry again later");
      }
    });
  }
}



handleEditUser(user: UpdatedUser) {

    this._userService.updateUser(user).subscribe({
      next: (response) => {
        this.loadData();
        alert("Account information has been updated successfully");
        this.isModalOpen = false;
      },
      error: (error) => {
        alert("Error occurred while editing the user account\nTry again later");
      }
    });
  
}

handleAddUser(user: SignedUpUser) {

    user.companyId = this.currentLoggedInUserCompany.id;

    this._userService.addUser(user).subscribe({
      next: (response) => {
        alert("New employee account has been created successfully");
        this.loadData();
        this.isModalOpen = false;
      },
      error: (error) => { 
        alert("Error occurred while creating the employee account\nTry again later");
      }
  });
     
}

}
