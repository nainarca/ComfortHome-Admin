import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';

export interface PGHouse {
  id?: number;
  pg_number: string;
  house_name: string;
  floor_number: number;
  flat_number: string;
  total_rooms: number;
  accessories: string;
  incharge_name: string;
  incharge_phone: string;
  house_type: 'Rent' | 'Own';
  total_rent_paid?: number;
  maintenance_cost?: number;
  rooms?: PGRoom[];
}

export interface PGRoom {
  id?: number;
  room_number: string;
  total_beds: number;
  photos: string[];
  beds?: PGBed[];
}

export interface PGBed {
  id?: number;
  bed_number: string;
  bed_cost: number;
  is_occupied: boolean;
  customer_name?: string;
  customer_phone?: string;
  customer_address?: string;
  booking_date?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class PGDataService {
  private pgHousesSubject = new BehaviorSubject<PGHouse[]>([]);
  public pgHouses$ = this.pgHousesSubject.asObservable();
  private dataUrl = 'assets/data/pg-houses.json';

  constructor(private http: HttpClient) {
    this.loadPGHouses();
  }

  private loadPGHouses() {
    this.http.get<PGHouse[]>(this.dataUrl)
      .pipe(
        map(data => {
          // Convert date strings back to Date objects
          data.forEach(pg => {
            pg.rooms?.forEach(room => {
              room.beds?.forEach(bed => {
                if (bed.booking_date) {
                  bed.booking_date = new Date(bed.booking_date);
                }
              });
            });
          });
          return data;
        }),
        catchError(error => {
          console.error('Error loading PG houses:', error);
          return of([]);
        })
      )
      .subscribe(data => {
        this.pgHousesSubject.next(data);
      });
  }

  getAllPGHouses(): Observable<PGHouse[]> {
    return this.pgHouses$;
  }

  getPGHouses(): PGHouse[] {
    return this.pgHousesSubject.value;
  }

  addPGHouse(pgHouse: PGHouse): void {
    const currentHouses = this.pgHousesSubject.value;
    const newId = Math.max(...currentHouses.map(pg => pg.id || 0)) + 1;
    const newPGHouse = { ...pgHouse, id: newId };
    
    // Generate beds for all rooms
    if (newPGHouse.rooms) {
      newPGHouse.rooms.forEach(room => {
        if (room.beds) {
          room.beds = room.beds.map((bed, index) => ({
            ...bed,
            id: Math.random() * 1000000, // Simple ID generation for demo
            bed_number: bed.bed_number || `Bed ${index + 1}`
          }));
        }
      });
    }

    const updatedHouses = [...currentHouses, newPGHouse];
    this.pgHousesSubject.next(updatedHouses);
    
    // TODO: In a real application, save to JSON file or API
    // For now, data is stored in memory only
    console.log('PG House added:', newPGHouse);
  }

  updatePGHouse(pgHouse: PGHouse): void {
    const currentHouses = this.pgHousesSubject.value;
    const index = currentHouses.findIndex(pg => pg.id === pgHouse.id);
    if (index !== -1) {
      currentHouses[index] = pgHouse;
      this.pgHousesSubject.next([...currentHouses]);
    }
  }

  deletePGHouse(pgId: number): void {
    const currentHouses = this.pgHousesSubject.value;
    const filteredHouses = currentHouses.filter(pg => pg.id !== pgId);
    this.pgHousesSubject.next(filteredHouses);
  }

  getPGHouseById(id: number): PGHouse | undefined {
    return this.pgHousesSubject.value.find(pg => pg.id === id);
  }

  getAllAvailableBeds(): PGBed[] {
    const allBeds: PGBed[] = [];
    this.pgHousesSubject.value.forEach(pg => {
      pg.rooms?.forEach(room => {
        room.beds?.forEach(bed => {
          if (!bed.is_occupied) {
            allBeds.push({
              ...bed,
              // Add PG and room info for easier access
              ...bed,
              // We'll add these properties when needed
            });
          }
        });
      });
    });
    return allBeds;
  }

  bookBed(bedId: number, customerInfo: {
    customer_name: string;
    customer_phone: string;
    customer_address: string;
  }): boolean {
    const currentHouses = this.pgHousesSubject.value;
    let bedFound = false;

    for (const pg of currentHouses) {
      for (const room of pg.rooms || []) {
        for (const bed of room.beds || []) {
          if (bed.id === bedId && !bed.is_occupied) {
            bed.is_occupied = true;
            bed.customer_name = customerInfo.customer_name;
            bed.customer_phone = customerInfo.customer_phone;
            bed.customer_address = customerInfo.customer_address;
            bed.booking_date = new Date();
            bedFound = true;
            break;
          }
        }
        if (bedFound) break;
      }
      if (bedFound) break;
    }

    if (bedFound) {
      this.pgHousesSubject.next([...currentHouses]);
    }

    return bedFound;
  }

  getTotalBeds(pg: PGHouse): number {
    return pg.rooms?.reduce((total, room) => total + (room.beds?.length || 0), 0) || 0;
  }

  getOccupiedBeds(pg: PGHouse): number {
    return pg.rooms?.reduce((total, room) => 
      total + (room.beds?.filter(bed => bed.is_occupied).length || 0), 0) || 0;
  }

  getAvailableBeds(pg: PGHouse): number {
    return this.getTotalBeds(pg) - this.getOccupiedBeds(pg);
  }
}
