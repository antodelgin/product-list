import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-sign-up',
  standalone: false,
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUpComponent {

  submitted: boolean = false;
  success: boolean = false;
  signUpForm !: FormGroup;

  constructor(private fb: FormBuilder){
    this.signUpForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }


  onSubmit(){
    this.submitted = true;
    console.log(this.signUpForm.controls['name'].value);

    if(this.signUpForm.invalid){
      return;
    }

    if(this.signUpForm.valid){
      const userData = this.signUpForm.value;
      console.log(this.signUpForm.value);
      localStorage.setItem('userData', JSON.stringify(userData));
      // console.log('saved to local');
    }

    this.success = true;

    this.signUpForm.reset();

    this.submitted = false;
    
  }

}
