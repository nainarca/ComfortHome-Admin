import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PGDataService, PGHouse, PGRoom, PGBed } from '../../services/pg-data.service';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-panel.component.html',
  styleUrls: ['./admin-panel.component.css']
})
export class AdminPanelComponent implements OnInit {
  pgHouses: PGHouse[] = [];
  showAddPGForm = false;
  selectedService = 'pg';
  
  // Form data for new PG
  newPG: PGHouse = {
    pg_number: '',
    house_name: '',
    floor_number: 1,
    flat_number: '',
    total_rooms: 1,
    accessories: '',
    incharge_name: '',
    incharge_phone: '',
    house_type: 'Own',
    total_rent_paid: 0,
    maintenance_cost: 0,
    rooms: []
  };

  constructor(private pgDataService: PGDataService) {}

  ngOnInit() {
    this.pgDataService.getAllPGHouses().subscribe(pgHouses => {
      this.pgHouses = pgHouses;
    });
  }


  selectService(service: string) {
    this.selectedService = service;
  }

  showAddPGPopup() {
    this.showAddPGForm = true;
    this.resetForm();
  }

  closeAddPGPopup() {
    this.showAddPGForm = false;
    this.resetForm();
  }

  resetForm() {
    this.newPG = {
      pg_number: '',
      house_name: '',
      floor_number: 1,
      flat_number: '',
      total_rooms: 1,
      accessories: '',
      incharge_name: '',
      incharge_phone: '',
      house_type: 'Own',
      total_rent_paid: 0,
      maintenance_cost: 0,
      rooms: []
    };
    this.generateRooms();
  }

  generateRooms() {
    this.newPG.rooms = [];
    for (let i = 1; i <= this.newPG.total_rooms; i++) {
      this.newPG.rooms.push({
        room_number: `Room ${i}`,
        total_beds: 2,
        photos: [],
        beds: []
      });
    }
  }

  onTotalRoomsChange() {
    this.generateRooms();
  }

  generateBeds(room: PGRoom) {
    room.beds = [];
    for (let i = 1; i <= room.total_beds; i++) {
      room.beds.push({
        bed_number: `Bed ${i}`,
        bed_cost: 0,
        is_occupied: false
      });
    }
  }

  onTotalBedsChange(room: PGRoom) {
    this.generateBeds(room);
  }

  addPG() {
    if (this.validateForm()) {
      // Generate beds for all rooms
      this.newPG.rooms?.forEach(room => {
        this.generateBeds(room);
      });

      // Add the new PG using the service
      this.pgDataService.addPGHouse(this.newPG);
      this.closeAddPGPopup();
      alert('PG added successfully!');
    }
  }

  validateForm(): boolean {
    if (!this.newPG.pg_number || !this.newPG.house_name || !this.newPG.incharge_name || !this.newPG.incharge_phone) {
      alert('Please fill in all required fields');
      return false;
    }

    // Check if PG number already exists
    if (this.pgHouses.some(pg => pg.pg_number === this.newPG.pg_number)) {
      alert('PG number already exists');
      return false;
    }

    return true;
  }

  deletePG(pgId: number) {
    if (confirm('Are you sure you want to delete this PG?')) {
      this.pgDataService.deletePGHouse(pgId);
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