import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomepageComponent } from './components/homepage/homepage.component';
import { RoomDetailsComponent } from './components/room-details/room-details.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { AdminPanelComponent } from './components/admin-panel/admin-panel.component';
import { PgAccommodationComponent } from './components/pg-accommodation/pg-accommodation.component';

const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'room-details/:id', component: RoomDetailsComponent },
  { path: 'terms-conditions', component: TermsConditionsComponent },
  { path: 'admin', component: AdminPanelComponent },
  { path: 'pg-accommodation', component: PgAccommodationComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
