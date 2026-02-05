import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { ProductService } from '../../services/productService';
import { CartService } from '../../services/cart-service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent {

  product$!: Observable<any>;
  quantity = 1;
  added: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product$ = this.productService.getProductById(id);
  }

  addToCart(product: any) {
    const productWithQuantity = {
      ...product, quantity: this.quantity
    }
    this.cartService.addToCart(productWithQuantity);
  }

  logout(){
    sessionStorage.clear();
  }

  decreaseQuantity(id: number){
    if(this.quantity > 1)
    this.quantity--;

  }

  increaseQuantity(id: number){
    if(this.quantity >= 1){
      this.quantity++;
    }
  }
}
