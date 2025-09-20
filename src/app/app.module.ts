import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomepageComponent } from './components/homepage/homepage.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { PaymentPopupComponent } from './components/payment-popup/payment-popup.component';
import { RoomDetailsComponent } from './components/room-details/room-details.component';
import { TermsConditionsComponent } from './components/terms-conditions/terms-conditions.component';
import { PgAccommodationComponent } from './components/pg-accommodation/pg-accommodation.component';
import { PaymentService } from './services/payment.service';

@NgModule({
  declarations: [
    AppComponent,
    HomepageComponent,
    HeaderComponent,
    FooterComponent,
    PaymentPopupComponent,
    RoomDetailsComponent,
    TermsConditionsComponent,
    PgAccommodationComponent
  ],
        imports: [
          BrowserModule,
          AppRoutingModule,
          BrowserAnimationsModule,
          HttpClientModule,
          FormsModule,
          MatToolbarModule,
          MatButtonModule,
          MatCardModule,
          MatIconModule,
          MatFormFieldModule,
          MatInputModule,
          MatSnackBarModule
        ],
  providers: [PaymentService],
  bootstrap: [AppComponent]
})
export class AppModule { }
