import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { ParentComponent } from './parent/parent.component';
import { Catalogue } from './catalogue/catalogue';

export const routes: Routes = [
  //{ path: '', component: HomePage },
  //{ path: 'parent', component: ParentComponent },
  { path: 'catalogue', component: Catalogue },
];