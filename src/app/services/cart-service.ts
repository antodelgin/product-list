import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { ProductService } from './productService';

export interface CartItem{

  id: number,
  title: string,
  price: number,
  quantity: number

}

@Injectable({
  providedIn: 'root',
})
export class CartService {

  // cartItemSub = new BehaviorSubject<any[]>([]);
  cartItemSub = new BehaviorSubject<any[]>(this.loadFromStorage());
  // cartItemSub = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  cartItems$ = this.cartItemSub.asObservable();


    // overallPrice$  = this.cartItems$.pipe(
    // map(items => {
    //   const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0 );
    //   return total.toFixed(2);
    // })
    // )

    // overallQuantity$ = this.cartItems$.pipe(
    //   map(items =>{
    //     const total = items.reduce((acc, item) => acc + item.quantity, 0);
    //     return total;
    //   })
    // )
  //   overallQuantity$ = this.cartItems$.pipe(
  //   map(items =>
  //     items.reduce((acc, item) => acc + item.quantity, 0)
  //   )
  // );

  overallQuantity$ = this.cartItems$.pipe(
    map(items => items.reduce((acc, item) => acc + item.quantity, 0))
  );

  overallPrice$ = this.cartItems$.pipe(
    map(items =>
      items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    )
  );
  

  addToCart(product: CartItem){
    const items = [...this.cartItemSub.value];
    console.log(items);


    const existing = items.find(p => p.id === product.id);

    if(existing){
      existing.quantity +=  product.quantity;
    }else{
      items.push({...product, quantity: product.quantity});
    }


    this.cartItemSub.next(items);
    this.saveToStorage(items);

    // items.push(product);
    // console.log(items);

  }

  saveToStorage(items: any){

    localStorage.setItem('cart_data', JSON.stringify(items)); // But localStorage can only store plain data (objects/arrays), not BehaviorSubject, not Observable
  }

  loadFromStorage(): any[]{
    const items = localStorage.getItem('cart_data');
    return items ? JSON.parse(items): [];
  }

  increaseQuantity(id: number){
    const items = [...this.cartItemSub.value];
    const item = items.find(p=> p.id === id);

    if(item.quantity >= 1){
      item.quantity += 1;
      this.cartItemSub.next(items);
      this.saveToStorage(items);
    }

  }

  decreaseQuantity(id: number){

    const items = [...this.cartItemSub.value];
    const item = items.find(p=> p.id === id);

    if(item.quantity > 1){
      item.quantity -= 1;

      this.cartItemSub.next(items);
      this.saveToStorage(items);
    }
  }

  removeItem(id: number){
    
    const items = [...this.cartItemSub.value];
    const item = items.filter(p => p.id !==id );

    this.cartItemSub.next(item);
    console.log(this.cartItemSub.value);
    
    this.saveToStorage(item)
  }
}
