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

  getProducts(): Observable<any[]>{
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

  getProductById(id: number): Observable<any>{
    return this.http.get<any>(`${this.apiUrl}/${id}`)
      .pipe(
        map(p => ({
          id: p.id,
          title: p.title,
          thumbnail: p.thumbnail,
          description: p.description,
          brand: p.brand,
          category: p.category,
          price: p.price,
          rating: p.rating,
          dimensions: p.dimensions,
          warrantyInformation: p.warrantyInformation,
          shippingInformation: p.shippingInformation,
          availabilityStatus: p.availabilityStatus,
          returnPolicy: p.returnPolicy,
          quantity: 1

        }))
      )
  }

}
