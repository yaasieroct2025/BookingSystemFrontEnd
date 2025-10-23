export interface Booking {
    id:number;
    bookingNumber : string;
    details : string;
    apartmentId : number;
    personId : number;
    vehicleId : number;
    startDate : string;
    endDate : string;
    vehicleUsedFrom  : string;
    vehicleUseUntil : string;
}
