import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login';
import { ReactiveFormsModule } from '@angular/forms';
import { SignUpComponent } from './sign-up/sign-up';
import { AuthRoutingModule } from './auth-routing-module';



@NgModule({
  declarations: [
    LoginComponent,
    SignUpComponent
  ],
  imports: [
    CommonModule, ReactiveFormsModule,
    AuthRoutingModule
    ],
  exports: [LoginComponent, SignUpComponent]
})
export class AuthModule {}
