import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./login/login";
import { SignUpComponent } from "./sign-up/sign-up";

const routes: Routes = [
    // { path: '', redirectTo: 'login', pathMatch: 'full' },
    
    {
        path:'',
        component: LoginComponent
    },
    {
        path:'sign-up',
        component: SignUpComponent
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AuthRoutingModule{

}
