import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Person } from '../models/person';

@Injectable({
  providedIn: 'root'
})
export class PersonService {

  private backendApiUrl = environment.backendApiUrl;

  constructor(private http: HttpClient) { }

  getAllCVehicles(): Observable<any> {
    return this.http.get<Person>(this.backendApiUrl + 'Person/people');
  }
}
