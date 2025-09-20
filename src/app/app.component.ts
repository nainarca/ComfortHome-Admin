import { Component, OnInit } from '@angular/core';
import { PaymentService, PaymentData } from './services/payment.service';

@Component({
  selector: 'app-root',
  template: `
    <app-header></app-header>
    <router-outlet></router-outlet>
    <app-footer></app-footer>
    
    <!-- Payment Popup -->
    <app-payment-popup
      [isOpen]="isPaymentPopupOpen"
      [paymentData]="currentPaymentData"
      (close)="closePaymentPopup()"
      (paymentSuccess)="onPaymentSuccess($event)"
    ></app-payment-popup>
  `,
  styles: []
})
export class AppComponent implements OnInit {
  title = 'Comfort Home';
  isPaymentPopupOpen = false;
  currentPaymentData: PaymentData = { serviceName: '', amount: 0, description: '' };

  constructor(private paymentService: PaymentService) {}

  ngOnInit() {
    // Subscribe to payment popup state
    this.paymentService.paymentPopup$.subscribe(popupState => {
      this.isPaymentPopupOpen = popupState.isOpen;
      this.currentPaymentData = popupState.data;
    });
  }

  closePaymentPopup() {
    this.paymentService.closePaymentPopup();
  }

  onPaymentSuccess(paymentResult: any) {
    console.log('Payment successful:', paymentResult);
    // You can add success notification or redirect logic here
    alert(`Payment successful! Payment ID: ${paymentResult.paymentId}`);
  }
}
