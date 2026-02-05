import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard implements OnInit{


  @Input() variant: any;

  @Input() product!: any;
  @Input() quantity!: number;
  @Input() showQuantity = false;
  @Input() item!: any;

  @Output() increase = new EventEmitter<void>();
  @Output() decrease = new EventEmitter<void>();
  @Output() add = new EventEmitter<void>();
  @Output() remove = new EventEmitter<void>();
  
  ngOnInit(): void{

    console.log(this.item);
    

  }

}
