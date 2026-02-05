import { inject, NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';


export const authGuard = () => sessionStorage.getItem('isLoggedIn') ? true : inject(Router).createUrlTree(['/']);

const routes: Routes = [

  {
    path: 'home', 
    loadChildren: () => import('./home/home-module').then(m => m.HomeModule),
  },

  {
    path: 'products', 
    loadChildren: () => import('./products/products-module').then(m => m.ProductsModule),
  },

  {
    path: 'cart',
    loadChildren: () => import('./cart/cart-module').then(m => m.CartModule),
  },

  {
    path: '',
    loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule), 
  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
