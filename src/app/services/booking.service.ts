import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Booking } from '../models/booking';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  
  private backendApiUrl = environment.backendApiUrl;

  constructor(private http: HttpClient) { }

  getAllBookings(): Observable<any> {
    return this.http.get<Booking>(this.backendApiUrl + 'Booking/bookings');
  }

  saveBooking(booking : Booking) : Observable<any>{
    return this.http.post(this.backendApiUrl + 'Booking/create', booking);
  }
  
  deleteBooking(bookingNumber :  string) : Observable<any>{
    return this.http.delete(this.backendApiUrl + "Booking/delete?bookingNumber=" + bookingNumber);
  }

  updateBooking(booking: Booking): Observable<any> {
    return this.http.put(this.backendApiUrl + "Booking/update", booking);
  }
}
