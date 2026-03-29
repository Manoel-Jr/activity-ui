import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './pages/template/header/header';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Nav } from './pages/template/nav/nav';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { HomeComponent } from './views/home/home';
import { MatCardModule } from '@angular/material/card';
import { Activitys } from './activity/activitys/activitys';
import { ActivityCreate } from './activity/activity-create/activity-create';
import { MatButtonModule } from '@angular/material/button';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { ActivityUpdate } from './activity/activity-update/activity-update';
import { MatDialogModule } from '@angular/material/dialog';
import { ConfirmDialog } from './modal/shared/confirm-dialog/confirm-dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';


@NgModule({
  declarations: [
    App,
    Header,
    Nav,
    HomeComponent,
    Activitys,
    ActivityCreate,
    ActivityUpdate,
    ConfirmDialog,
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    MatTableModule,
    MatDialogModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule

  ],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
