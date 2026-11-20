export type ThemeMode = 'light' | 'dark' | 'system';
export type Language = 'en' | 'hi' | 'te';
export type PatientProfile = {
  fullName: string;
  phone: string;
  address: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  language: string;
};
export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  photoUrl: string;
  feeInr: number;
  languages: string[];
  experience: string;
  rating: number;
  about: string;
};
export type Slot = {
  id: string;
  doctorId: string;
  startsAt: string;
  endsAt: string;
  available: boolean;
};
export type Booking = {
  id: string;
  doctorId: string;
  doctorName: string;
  date: string;
  slotId: string;
  startsAt: string;
  endsAt: string;
  status: 'confirmed' | 'cancelled' | 'pending';
  createdAt: string;
};
export type Medicine = {
  id: string;
  name: string;
  dose: string;
  days: number;
  timing: ('morning' | 'afternoon' | 'night')[];
};
export type Prescription = {
  id: string;
  issuedAt: string;
  doctorName: string;
  clinicName: string;
  diagnosis: string;
  medicines: Medicine[];
};
export type LayoutTheme = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  festival: { name: string; greeting: string; bannerImageUrl: string };
};
export type HomeTab = {
  id: string;
  label: string;
  icon: string;
  screen: 'home' | 'bookings' | 'prescriptions' | 'profile';
};
export type HomeSection = {
  id: string;
  type: string;
  background: { kind: 'color' | 'gradient' | 'image'; value: string };
  title: string;
  subtitle?: string;
  items: unknown[];
};
export type LayoutConfig = {
  version: number;
  id: string;
  name: string;
  theme: LayoutTheme;
  tabs: HomeTab[];
  sections: HomeSection[];
};
export type Reminder = {
  id: string;
  medicineId: string;
  medicine: string;
  dose: string;
  timing: 'morning' | 'afternoon' | 'night';
  days: number;
  enabled: boolean;
  notificationIds: string[];
};
