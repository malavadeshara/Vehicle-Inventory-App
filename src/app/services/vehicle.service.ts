import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle/vehicle.model';

// @Injectable({ providedIn: 'root' })
// export class VehicleService {

//   private readonly apiUrl = 'https://localhost:7263/api/v1/vehicle-inventory/vehicles';

//   constructor(private http: HttpClient) {}

//   getAllVehicles(): Observable<Vehicle[]> {
//     return this.http.get<Vehicle[]>(this.apiUrl);
//   }
// }

@Injectable({ providedIn: 'root' })
export class VehicleService {

  private readonly apiUrl =
    'https://localhost:7263/api/v1/vehicle-inventory/vehicles';

  constructor(private http: HttpClient) {}

  getAllVehicles(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.apiUrl);
  }

  getVehicleById(id: string): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.apiUrl}/${id}`);
  }
}