import { RouterModule, Routes } from "@angular/router";
import { CartDetails } from "./cart-details/cart-details";
import { NgModule } from "@angular/core";
import { authGuard } from "../app-routing-module";


const routes : Routes = [
    {
        path: '',
        component: CartDetails,
        canActivate: [authGuard]
    }
]

@NgModule(
    {
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule]
    }

)

export class CartRoutingModules{}