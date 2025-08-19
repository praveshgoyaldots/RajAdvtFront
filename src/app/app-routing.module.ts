
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AdvertisementPopupComponent } from './content/advertisement-popup/advertisement-popup.component';
import { AdvertisementComponent } from './content/advertisement/advertisement.component';
import { SideBarComponent } from './content/side-bar/side-bar.component';

const routes: Routes = [
  // { path: '', component: AdvertisementComponent },
  { path: '', component: AdvertisementPopupComponent },
  { path: 'rajadvt', component: AdvertisementComponent },

  { path: 'side-bar/:deptCode/:pageSize', component: SideBarComponent },
  { path: 'side-bar/:deptCode', component: SideBarComponent },
  { path: 'side-bar', component: SideBarComponent },

  { path: 'advertisement-popup', component: AdvertisementPopupComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
