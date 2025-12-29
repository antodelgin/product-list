import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from './product-list/product-list';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from "../app-routing-module";



@NgModule({
  declarations: [
    ProductList
  ],
  imports: [
    CommonModule, FormsModule,
    AppRoutingModule
],
  exports: [ProductList] 
})
export class ProductsModule { }
