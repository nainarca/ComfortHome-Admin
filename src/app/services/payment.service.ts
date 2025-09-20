import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface PaymentData {
  serviceName: string;
  amount: number;
  description: string;
}

export interface PaymentResult {
  paymentId: string;
  amount: number;
  method: string;
  customerName: string;
  timestamp: Date;
  status: 'success' | 'failed' | 'pending';
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private paymentPopupSubject = new BehaviorSubject<{isOpen: boolean, data: PaymentData}>({
    isOpen: false,
    data: { serviceName: '', amount: 0, description: '' }
  });

  private paymentHistorySubject = new BehaviorSubject<PaymentResult[]>([]);

  // Observable for payment popup state
  paymentPopup$ = this.paymentPopupSubject.asObservable();

  // Observable for payment history
  paymentHistory$ = this.paymentHistorySubject.asObservable();

  // Service pricing data
  private servicePricing = {
    'pg-accommodation': { serviceName: 'Paying Guest Accommodation', amount: 15000, description: 'Monthly rent for furnished accommodation' },
    'real-estate-rental': { serviceName: 'Real Estate Rental', amount: 25000, description: 'Monthly property rental' },
    'real-estate-sale': { serviceName: 'Real Estate Sale', amount: 5000000, description: 'Property purchase' },
    'land-deal': { serviceName: 'Land Deal', amount: 2000000, description: 'Land acquisition' },
    'water-supply': { serviceName: 'Drinking Water Supply', amount: 500, description: 'Monthly water supply' },
    'quick-pay': { serviceName: 'Quick Payment', amount: 1000, description: 'General payment' }
  };

  openPaymentPopup(serviceId: string) {
    const serviceData = this.servicePricing[serviceId as keyof typeof this.servicePricing];
    if (serviceData) {
      this.paymentPopupSubject.next({
        isOpen: true,
        data: serviceData
      });
    }
  }

  closePaymentPopup() {
    this.paymentPopupSubject.next({
      isOpen: false,
      data: { serviceName: '', amount: 0, description: '' }
    });
  }

  processPayment(paymentData: PaymentData, customerInfo: any, paymentMethod: string): Observable<PaymentResult> {
    return new Observable(observer => {
      // Simulate payment processing
      setTimeout(() => {
        const result: PaymentResult = {
          paymentId: 'PAY_' + Math.random().toString(36).substr(2, 9).toUpperCase(),
          amount: paymentData.amount,
          method: paymentMethod,
          customerName: customerInfo.name,
          timestamp: new Date(),
          status: Math.random() > 0.1 ? 'success' : 'failed' // 90% success rate
        };

        // Add to payment history
        const currentHistory = this.paymentHistorySubject.value;
        this.paymentHistorySubject.next([result, ...currentHistory]);

        observer.next(result);
        observer.complete();
      }, 2000);
    });
  }

  getPaymentHistory(): PaymentResult[] {
    return this.paymentHistorySubject.value;
  }

  getServicePricing() {
    return this.servicePricing;
  }
}
