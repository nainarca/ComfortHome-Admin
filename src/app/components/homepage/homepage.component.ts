import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PaymentService } from '../../services/payment.service';
import { PGDataService, PGHouse } from '../../services/pg-data.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.css']
})
export class HomepageComponent implements OnInit {
  pgHouses: PGHouse[] = [];

  constructor(
    private paymentService: PaymentService,
    private router: Router,
    private pgDataService: PGDataService
  ) { }

  ngOnInit() {
    this.pgDataService.getAllPGHouses().subscribe(pgHouses => {
      this.pgHouses = pgHouses;
    });
  }

  openPayment(serviceId: string) {
    this.paymentService.openPaymentPopup(serviceId);
  }

  viewDetails(serviceId: string) {
    this.router.navigate(['/room-details', serviceId]);
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  selectPG(pgId: number) {
    // Navigate to PG details or open booking form
    this.router.navigate(['/room-details', pgId]);
  }

  bookBed(bedId: number, customerInfo: {
    customer_name: string;
    customer_phone: string;
    customer_address: string;
  }) {
    const success = this.pgDataService.bookBed(bedId, customerInfo);
    if (success) {
      alert('Bed booked successfully!');
    } else {
      alert('Failed to book bed. Please try again.');
    }
  }

  getTotalBeds(pg: PGHouse): number {
    return this.pgDataService.getTotalBeds(pg);
  }

  getOccupiedBeds(pg: PGHouse): number {
    return this.pgDataService.getOccupiedBeds(pg);
  }

  getAvailableBeds(pg: PGHouse): number {
    return this.pgDataService.getAvailableBeds(pg);
  }
}
