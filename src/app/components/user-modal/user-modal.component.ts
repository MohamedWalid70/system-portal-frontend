import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { confirmPassValidator } from '../../validators/confirm-pass-validator/password-confirmation.validator';
import { SignedUpUser } from '../../interfaces/user-interfaces/signed-up-user';
import { UpdatedUser } from '../../interfaces/user-interfaces/updated-user';


@Component({
  selector: 'app-user-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './user-modal.component.html',
  styleUrls: ['./user-modal.component.css']
})
export class UserModalComponent {
    @Input() isOpen = false;
    @Input() isEditMode = false;
    @Input() userToEdit: UpdatedUser;
    @Output() closeModal = new EventEmitter<void>();
    @Output() editUser = new EventEmitter<UpdatedUser>();
    @Output() addUser = new EventEmitter<SignedUpUser>();

  userForm!: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder) {

    this.userToEdit = {email:'', id:0, name:'', password:''};
  }

  ngOnInit() {
    
  }


  ngOnChanges() {

    this.userForm = this.fb.group({
      
      name: [, [Validators.required, Validators.minLength(3)]],
      email: [, [Validators.required, Validators.email]],
      phoneNumber: [, [Validators.pattern(/^[0-9]{10,15}$/)]],
      password: [, [Validators.required, Validators.minLength(6), Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/)]],
      confirmPassword: [, [Validators.required]],
    }, {
      validators: confirmPassValidator('password', 'confirmPassword')
    });

    if (this.userToEdit && this.isEditMode) {
      
      this.userForm.controls["name"].setValue(this.userToEdit.name)
      this.userForm.controls["email"].setValue(this.userToEdit.email)
      this.userForm.controls["phoneNumber"].setValue(this.userToEdit.phoneNumber)


    }
  }

  close() {
    this.closeModal.emit();
  }

  onSubmit() {
    // console.log(this.userForm);
    if (this.userForm.valid) {
        if(this.userToEdit && this.isEditMode) {

          if(this.userForm.get('password')?.value == "") {
            this.userForm.get('password')?.setValue(null);
            this.userForm.get('confirmPassword')?.setValue(null);
          }

          if(this.userToEdit.email == this.userForm.get('email')?.value && 
            this.userToEdit.name == this.userForm.get('name')?.value &&
            this.userToEdit.phoneNumber == this.userForm.get('phoneNumber')?.value  && 
            this.userForm.get('password')?.value == null ) {
            
              alert("No changes were made");
              this.closeModal.emit();
              return;
          }

          if(this.userForm.get('password')?.value == null && 
            this.userForm.get('email')?.value == "" && 
            this.userForm.get('name')?.value == "" && 
            this.userForm.get('phoneNumber')?.value == "") {
            
            alert("No changes were made");
            this.closeModal.emit();
            return;
          }

            const userData: UpdatedUser = {
                name: this.userForm.get('name')?.value,
                email: this.userForm.get('email')?.value,
                phoneNumber: this.userForm.get('phoneNumber')?.value,
                password: this.userForm.get('password')?.value,
                id: this.userToEdit.id,
            };

            // console.log(userData);
            this.editUser.emit(userData);
        } 
        else {
            const userData: SignedUpUser = {
                name: this.userForm.get('name')?.value,
                email: this.userForm.get('email')?.value,
                phoneNumber: this.userForm.get('phoneNumber')?.value == "" ? null : this.userForm.get('phoneNumber')?.value,
                password: this.userForm.get('password')?.value,
            };

            this.addUser.emit(userData);
        }
    }
  }
} 