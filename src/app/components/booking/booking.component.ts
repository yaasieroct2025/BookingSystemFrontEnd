import { Component } from '@angular/core';
import { Booking } from '../../models/booking';
import { BookingService } from '../../services/booking.service';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { VehicleService } from '../../services/vehicle.service';
import { ApartmentService } from '../../services/apartment.service';
import { Apartment } from '../../models/apartment';
import { Vehicle } from '../../models/vehicle';
import { Person } from '../../models/person';
import { PersonService } from '../../services/person.service';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css',
  providers: [ConfirmationService, MessageService],
})
export class BookingComponent {
  bookings!: Booking[];
  bookingDialog: boolean = false;
  apartments!: Apartment[];
  selectedApartment: Apartment = {} as Apartment;
  vehicles!: Vehicle[];
  selectedVehicle: Vehicle = {} as Vehicle;
  apartmentDetails: any;
  vehicleDetails: any;
  isApartmentDetailsVisible: boolean = false;
  isVehicleDetailsVisible: boolean = false;
  isNew: boolean = false;
  people!: Person[];
  selectedPerson: Person = {} as Person;

  booking: Booking = {
    id: 0,
    bookingNumber: '',
    details: '',
    apartmentId: 0,
    personId: 0,
    vehicleId: 0,
    startDate: '',
    endDate: '',
    vehicleUsedFrom: '',
    vehicleUseUntil: '',
  };

  bookingForm!: FormGroup;

  constructor(
    private bookingService: BookingService,
    private formBuilder: FormBuilder,
    private apartmentService: ApartmentService,
    private vehicleService: VehicleService,
    private personService: PersonService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loadPeople();
    this.loadBookings();
    this.loadApartments();
    this.loadVehicles();

    this.isNew = true;

    this.bookingForm = this.formBuilder.group({
      id : new FormControl(null, null),
      person: new FormControl(null, null),
      bookingNumber: new FormControl(null, null),
      details: new FormControl(null, null),
      apartment: new FormControl(null, null),
      vehicle: new FormControl(null, null),
      startDate: new FormControl(null, null),
      endDate: new FormControl(null, null),
      vehicleUsedFrom: new FormControl(null, null),
      vehicleUseUntil: new FormControl(null, null),
    });
  }

  newBooking() {
    this.bookingForm.reset();
    this.isNew = false;
    this.bookingDialog = true;
  }

  editBooking(booking: Booking) {
    this.isNew = true;
    this.bookingDialog = true;
    this.bookingForm.patchValue({
      id: booking.id,
      bookingNumber: booking.bookingNumber,
      person: this.people.find((p) => p.id === booking.personId),
      details: booking.details,
      apartment: this.apartments.find((a) => a.id === booking.apartmentId),
      vehicle: this.vehicles.find((v) => v.id === booking.vehicleId),
      startDate: new Date(booking.startDate),
      endDate: new Date(booking.endDate),
      vehicleUsedFrom: new Date(booking.vehicleUsedFrom),
      vehicleUseUntil: new Date(booking.vehicleUseUntil),
    });

    console.log("booooooking is ", booking.id);
    //this.saveBooking();
  }

  apartmentChange() {
    this.isApartmentDetailsVisible = true;
    this.apartmentDetails = this.selectedApartment!.description;
  }

  vehicleChange() {
    this.isVehicleDetailsVisible = true;
    this.vehicleDetails =
      this.selectedVehicle!.make + ' R' + this.selectedVehicle!.price;
  }

  loadBookings() {
    this.bookingService.getAllBookings().subscribe(
      (data) => {
        this.bookings = data;
      },
      (error) => {
        console.error('Error fetching bookings', error);
      }
    );
  }

  loadPeople() {
    this.personService.getAllCVehicles().subscribe(
      (data) => {
        this.people = data;
      },
      (error) => {
        console.error('Error fetching people', error);
      }
    );
  }

  loadApartments() {
    this.apartmentService.getAllApartments().subscribe(
      (data) => {
        this.apartments = data;
      },
      (error) => {
        console.error('Error fetching apartments', error);
      }
    );
  }

  loadVehicles() {
    this.vehicleService.getAllCVehicles().subscribe(
      (data) => {
        this.vehicles = data;
      },
      (error) => {
        console.error('Error fetching vehicles', error);
      }
    );
  }

  hideDialog() {
    this.bookingForm.reset();
    this.bookingDialog = false;
  }

  saveBooking() {
  
    var booking: Booking = {
      id: (!this.isNew) ? 0 : this.bookingForm.get('id')?.value,
      bookingNumber: (!this.isNew) ? 'fakebookingnumber' : this.bookingForm.get('bookingNumber')?.value,
      details: this.bookingForm.get('details')?.value,
      apartmentId: this.selectedApartment.id,
      personId: this.selectedPerson.id,
      vehicleId: this.selectedVehicle.id,
      startDate: this.bookingForm.get('startDate')?.value,
      endDate: this.bookingForm.get('endDate')?.value,
      vehicleUsedFrom: this.bookingForm.get('vehicleUsedFrom')?.value,
      vehicleUseUntil: this.bookingForm.get('vehicleUseUntil')?.value,
    };
    
    if((!this.isNew))
    {
      this.bookingService.saveBooking(booking).subscribe(
        (result) => {
          console.log(result);
          this.loadBookings();
          this.bookingForm.reset();
        },
        (error) => {
          console.error('Error saving booking', error);
        }
      );
    }
    else{
      this.bookingService.updateBooking(booking).subscribe(
        (result) => {
          console.log(result);
          this.loadBookings();
          this.bookingForm.reset();
        },
        (error) => {
          console.error('Error updating booking', error);
        }
      );
    }

    this.bookingDialog = false;
  }

  deleteBooking(event: Event, bookingNumber: string) {
    this.confirmationService.confirm({
      target: event.target as EventTarget,
      message: 'Are you sure you want to Delete?',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.messageService.add({
          severity: 'info',
          summary: 'Confirmed',
          detail: 'You have accepted',
          life: 3000,
        });
        this.bookingService.deleteBooking(bookingNumber).subscribe(
          (result) => {
            this.bookings = this.bookings.filter(
              (item) => item.bookingNumber !== bookingNumber
            );
          },
          (error) => {
            console.error('Error deleting record', error);
          }
        );
      },
      reject: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Rejected',
          detail: 'You have rejected',
          life: 3000,
        });
      },
    });
  }
}
