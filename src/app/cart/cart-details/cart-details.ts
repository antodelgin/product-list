import { Component } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { BehaviorSubject, map, Observable } from 'rxjs';

@Component({
  selector: 'app-cart-details',
  standalone: false,
  templateUrl: './cart-details.html',
  styleUrl: './cart-details.css',
})
export class CartDetails {

  cartItems$ !: Observable<any[]>;
  overallPrice$ !: Observable<number>;
  overallQuantity$ !: Observable<number>

  constructor(private cartService: CartService){
    
  }

  ngOnInit(){
    this.cartItems$ = this.cartService.cartItemSub;

    this.overallPrice$ = this.cartService.overallPrice$;
    this.overallQuantity$ = this.cartService.overallQuantity$;

    // this.overallPrice$  = this.cartItems$.pipe(
    //   map(items => {
    //     const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0 );
    //     return total.toFixed(2);
    //   })
    // )

    // this.overallQuantity$ = this.cartItems$.pipe(
    //   map(items =>{
    //     const total = items.reduce((acc, item) => acc + item.quantity, 0);
    //     return total;
    //   })
    // )
  }

  decreaseQuantity(id: number){
    this.cartService.decreaseQuantity(id);
    
  }

  increaseQuantity(id: number){
    this.cartService.increaseQuantity(id);
  }

  removeItem(id: number){
    this.cartService.removeItem(id);

  }
  
}
