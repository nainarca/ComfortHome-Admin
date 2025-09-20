import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PGDataService, PGHouse } from '../../services/pg-data.service';

@Component({
  selector: 'app-pg-accommodation',
  templateUrl: './pg-accommodation.component.html',
  styleUrls: ['./pg-accommodation.component.css']
})
export class PgAccommodationComponent implements OnInit {
  pgHouses: PGHouse[] = [];
  loading = true;
  
  // Location popup functionality
  showLocationPopup = false;
  selectedPG: PGHouse | null = null;

  constructor(
    private pgDataService: PGDataService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadPGHouses();
  }

  loadPGHouses() {
    this.pgDataService.getAllPGHouses().subscribe(pgHouses => {
      this.pgHouses = pgHouses;
      this.loading = false;
    });
  }

  selectPG(pgId: number) {
    this.router.navigate(['/room-details', pgId]);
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

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openLocationPopup(pg: PGHouse) {
    this.selectedPG = pg;
    this.showLocationPopup = true;
  }

  closeLocationPopup() {
    this.showLocationPopup = false;
    this.selectedPG = null;
  }

  getGoogleMapsUrl(pg: PGHouse | null): string {
    if (!pg) return '';
    
    // Create a search query for the PG location
    const query = `Floor ${pg.floor_number}, ${pg.flat_number}, Chennai, Tamil Nadu`;
    const encodedQuery = encodeURIComponent(query);
    
    return `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dgsWUQbCLdxJY0&q=${encodedQuery}`;
  }

  openInGoogleMaps(pg: PGHouse | null) {
    if (!pg) return;
    
    const query = `Floor ${pg.floor_number}, ${pg.flat_number}, Chennai, Tamil Nadu`;
    const encodedQuery = encodeURIComponent(query);
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
    
    window.open(mapsUrl, '_blank');
  }
}