import { NgModule } from "@angular/core";
import { Router, RouterModule, Routes } from "@angular/router";
import { ProductListComponent } from "./product-list/product-list";
import { ProductDetailsComponent } from "./product-details/product-details";
import { authGuard } from "../app-routing-module";

const routes: Routes = [
    {
        path: '', component: ProductListComponent, canActivate: [authGuard]
    },
    {
        path: 'product/:id', component: ProductDetailsComponent, canActivate: [authGuard]
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})

export class ProductsRoutingModule{
    
}