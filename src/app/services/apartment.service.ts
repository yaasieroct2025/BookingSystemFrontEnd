import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Apartment } from '../models/apartment';

@Injectable({
  providedIn: 'root'
})
export class ApartmentService {

  private backendApiUrl = environment.backendApiUrl;

  constructor(private http: HttpClient) { }

  getAllApartments(): Observable<any> {
    return this.http.get<Apartment>(this.backendApiUrl + 'Apartment/apartments');
  }
}
