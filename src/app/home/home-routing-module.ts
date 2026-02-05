import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { Home } from "./home/home";
import { authGuard } from "../app-routing-module";


const routes : Routes = [
    {
        path: '',
        component: Home,
        canActivate: [authGuard]
    }
]

@NgModule(
    {
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule]
    }

)

export class HomeRoutingModule{}