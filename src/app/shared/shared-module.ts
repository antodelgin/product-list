import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCard } from './product-card/product-card';
import { Header } from './header/header';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [ProductCard, Header],
  imports: [
    CommonModule, RouterModule
  ],
  exports: [ProductCard, Header]
})
export class SharedModule { }
