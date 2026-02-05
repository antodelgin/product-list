import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { email } from '@angular/forms/signals';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  error: boolean=false;
  submitted: boolean = false;

  loginForm !: FormGroup;
  constructor(private fb: FormBuilder, private router: Router){
    this.loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });
  }
  

  onSubmit(){
    this.submitted = true;

    if(this.loginForm.valid){
      const storedData = JSON.parse(localStorage.getItem('userData') || '{}')
      const loginData = this.loginForm.value;

      // console.log(loginData, storedData);

      if(storedData.email === loginData.email && storedData.password === loginData.password){

        console.log('login successful');
        
        sessionStorage.setItem('isLoggedIn', 'true');
        this.router.navigate(['/home']);

      }else{
        this.error=true;
        // console.log('wrong data');
        // setTimeout(() => {this.error=false},5000)
      }
    }

    if(this.loginForm.invalid){
        // console.log('wrong data');

      return;
    }
  }
}
