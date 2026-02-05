import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  ProductListComponent } from './product-list/product-list';
import { FormsModule } from '@angular/forms';
import { ProductDetailsComponent } from './product-details/product-details';
import { ProductsRoutingModule } from './products-routing-module';
import { SharedModule } from '../shared/shared-module';
import { Header } from '../shared/header/header';



@NgModule({
  declarations: [
    ProductListComponent,
    ProductDetailsComponent,
    
  ],
  imports: [
    CommonModule, FormsModule,
    ProductsRoutingModule, SharedModule

],
  exports: [ProductListComponent, ProductDetailsComponent] 
  ,
})
export class ProductsModule { }
