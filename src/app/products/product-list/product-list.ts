import { Component, OnInit } from '@angular/core';
import { ProductService, ProductDisplay } from '../../services/productService';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  products$!: Observable<ProductDisplay[]>;
  categories$!: Observable<string[]>;
  filteredProducts$!: Observable<ProductDisplay[]>
  
  private searchTerm$ = new BehaviorSubject<string>('');
  private selectedCategory$ = new BehaviorSubject<string>('All');

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products$ = this.productService.getProducts();

    this.categories$ = this.products$.pipe(
      map(products => [
        'All',
        ...Array.from(new Set(products.map(p => p.category)))
      ])
    );


    this.filteredProducts$ = combineLatest([this.products$, this.selectedCategory$, this.searchTerm$]).pipe(
      map(([products, category, search]) => {
        const term = search.toLowerCase();

        return products.filter(p => {
          const matchedCategory = category === 'All' || p.category === category;

          const matchedSearch = !term || p.title.toLowerCase().includes(term);

          return matchedCategory && matchedSearch;
        })
      }
        // category ==='All' ? products : products.filter(p => p.category === category))
    ))

  }

  onCategoryChange(category: string){
    this.selectedCategory$.next(category);
  }

  onSearch(value: string) {
    this.searchTerm$.next(value);
  }


}
