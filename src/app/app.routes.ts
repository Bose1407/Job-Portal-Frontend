import { Routes } from '@angular/router';
import { GeneralComponent } from './general-component/general-component';
import { Home } from './home/home';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { ProfileComponent } from './profile/profile';

export const routes: Routes = [
    {path:'api/health',component: GeneralComponent},
    {path:'',component:Home},
    {path:'signin',component:Signin},
    {path:'signup',component:Signup},
    {path:'jobs',loadComponent:()=>import('./jobs/jobs').then(c=>c.Jobs)},
    {path:'profile',component:ProfileComponent}
];
