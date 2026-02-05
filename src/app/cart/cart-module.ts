import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartDetails } from './cart-details/cart-details';
import { CartRoutingModules } from './cart-routing-module';
import { FormsModule } from "@angular/forms";
import { SharedModule } from '../shared/shared-module';



@NgModule({
  declarations: [
    CartDetails
  ],
  imports: [
    CommonModule,
    CartRoutingModules,
    FormsModule,
    SharedModule
],
  exports: [
    CartDetails
  ]
})
export class CartModule { }
