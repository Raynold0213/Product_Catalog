import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListComponent } from './list/list.component';
import { DetailsComponent } from './details/details.component';

export const routes: Routes = [
    {path:'', component: HomeComponent},
    {path:'list', component: ListComponent},
    {path:'details/:id', component: DetailsComponent}
];
