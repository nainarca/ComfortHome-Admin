import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RealEstateData {
  serviceInfo: any;
  rentProperties: any[];
  saleProperties: any[];
}

export interface PGAccommodationData {
  serviceInfo: any;
  roomTypes: any[];
  availability: any;
  facilities: any;
  policies: any;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private baseUrl = 'assets/data/';

  constructor(private http: HttpClient) { }

  getRealEstateData(): Observable<RealEstateData> {
    return this.http.get<RealEstateData>(`${this.baseUrl}real-estate.json`);
  }

  getPGAccommodationData(): Observable<PGAccommodationData> {
    return this.http.get<PGAccommodationData>(`${this.baseUrl}pg-accommodation.json`);
  }
}
