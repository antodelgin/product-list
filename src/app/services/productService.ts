import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';


export interface ProductDisplay {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  http = inject(HttpClient);

  apiUrl = 'https://dummyjson.com/products'

  getProducts(): Observable<ProductDisplay[]>{
    return this.http.get<any>(this.apiUrl)
      .pipe(
        map(res => res.products.map((p:any) =>({
          id: p.id,
          title: p.title,
          category: p.category,
          thumbnail: p.thumbnail
        })))
      )
  };

}
