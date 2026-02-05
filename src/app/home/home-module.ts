import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from './home/home';
import { AppRoutingModule } from "../app-routing-module";
import { HomeRoutingModule } from './home-routing-module';



@NgModule({
  declarations: [
    Home
  ],
  imports: [
    CommonModule,
    HomeRoutingModule
],
exports: [
  Home
]
})
export class HomeModule { }
