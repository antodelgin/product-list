import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  // loggedIn: boolean = sessionStorage.getItem('isLoggedIn') === 'true' ? true : false;

  overallQuantity$ !: Observable<number>;

  constructor(private router: Router, private cartService: CartService) {
    this.overallQuantity$ = this.cartService.overallQuantity$;
  }

  logout(){
    sessionStorage.clear();
    this.router.navigate(['/']);
  }

  
}
