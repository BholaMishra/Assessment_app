export type RootStackParamList = {
  Register: undefined;
  Home: undefined;
  Doctors: { specialty?: string; query?: string } | undefined;
  DoctorDetails: { doctorId: string };
  Booking: {
    doctorId?: string;
    serviceId?: string;
    serviceName?: string;
    feeInr?: number;
  };
  Bookings: undefined;
  Prescriptions: undefined;
  PrescriptionDetails: { prescriptionId: string };
  Profile: undefined;
  Reminders: undefined;
};
