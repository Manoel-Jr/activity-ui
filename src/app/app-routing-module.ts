import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './views/home/home';
import { Activitys } from './activity/activitys/activitys';
import { ActivityCreate } from './activity/activity-create/activity-create';
import { ActivityUpdate } from './activity/activity-update/activity-update';
import { ConfirmDialog } from './modal/shared/confirm-dialog/confirm-dialog';

const routes: Routes = [
  {path: 'home', component: HomeComponent},
  {path: 'activitys', component: Activitys},
  {path: 'create-activity',component: ActivityCreate},
  {path: 'update-activity/:id',component: ActivityUpdate},
  {path: 'delete/:id',component: ConfirmDialog}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
