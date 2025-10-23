import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicle } from '../models/vehicle';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {
  
  private backendApiUrl = environment.backendApiUrl;

  constructor(private http: HttpClient) { }

  getAllCVehicles(): Observable<any> {
    return this.http.get<Vehicle>(this.backendApiUrl + 'Vehicle/vehicles');
  }
}
