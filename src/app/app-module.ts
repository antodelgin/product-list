import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { HttpClientModule } from '@angular/common/http';

import { App } from './app';
import { ProductsModule } from './products/products-module';
import { AuthModule } from './auth/auth-module';
import { Header } from './shared/header/header';
import { ProductCard } from './shared/product-card/product-card';
import { SharedModule } from './shared/shared-module';

@NgModule({
  declarations: [
    App,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    SharedModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
