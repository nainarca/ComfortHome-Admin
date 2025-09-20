import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface PaymentData {
  serviceName: string;
  amount: number;
  description: string;
}

@Component({
  selector: 'app-payment-popup',
  templateUrl: './payment-popup.component.html',
  styleUrls: ['./payment-popup.component.css']
})
export class PaymentPopupComponent {
  @Input() isOpen = false;
  @Input() paymentData: PaymentData = {
    serviceName: '',
    amount: 0,
    description: ''
  };
  @Output() close = new EventEmitter<void>();
  @Output() paymentSuccess = new EventEmitter<any>();

  selectedPaymentMethod = 'phonepe';
  customerName = '';
  customerEmail = '';
  customerPhone = '';
  paymentAmount = 10000; // Default amount
  acceptTerms = false;
  isProcessing = false;

  paymentMethods = [
    { id: 'phonepe', name: 'PhonePe', icon: '📱', color: 'bg-purple-100 text-purple-600' },
    { id: 'upi', name: 'UPI', icon: '💳', color: 'bg-blue-100 text-blue-600' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', color: 'bg-green-100 text-green-600' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦', color: 'bg-orange-100 text-orange-600' }
  ];

  onClose() {
    this.close.emit();
  }

  onPaymentMethodChange(method: string) {
    this.selectedPaymentMethod = method;
  }

  async processPayment() {
    if (!this.customerName || !this.customerPhone) {
      alert('Please fill in all required fields');
      return;
    }

    if (!this.acceptTerms) {
      alert('Please accept the Terms and Conditions to proceed');
      return;
    }

    if (!this.paymentAmount || this.paymentAmount < 1) {
      alert('Please enter a valid payment amount');
      return;
    }

    this.isProcessing = true;

    // Simulate payment processing
    try {
      await this.simulatePaymentProcessing();
      
      // Emit success event
      this.paymentSuccess.emit({
        paymentId: this.generatePaymentId(),
        amount: this.paymentAmount,
        method: this.selectedPaymentMethod,
        customerName: this.customerName,
        timestamp: new Date()
      });

      // Reset form
      this.resetForm();
      this.onClose();
      
    } catch (error) {
      alert('Payment failed. Please try again.');
    } finally {
      this.isProcessing = false;
    }
  }

  private async simulatePaymentProcessing(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 2000); // 2 second delay to simulate processing
    });
  }

  private generatePaymentId(): string {
    return 'PAY_' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  private resetForm() {
    this.customerName = '';
    this.customerEmail = '';
    this.customerPhone = '';
    this.paymentAmount = 10000;
    this.acceptTerms = false;
    this.selectedPaymentMethod = 'phonepe';
  }

  getPaymentInstructions() {
    switch (this.selectedPaymentMethod) {
      case 'phonepe':
        return 'Open PhonePe app and scan QR code or send money to +91 98409 89820';
      case 'upi':
        return 'Use any UPI app (GPay, Paytm, PhonePe) and send money to comfort.home@paytm';
      case 'card':
        return 'Enter your card details securely - all transactions are encrypted';
      case 'netbanking':
        return 'Select your bank from the list and complete payment securely';
      default:
        return 'Complete payment using selected method';
    }
  }

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(() => {
      // You could add a toast notification here
      alert('Copied to clipboard: ' + text);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  }
}
