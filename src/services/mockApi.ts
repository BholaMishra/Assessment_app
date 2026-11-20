import configData from '../data/config.json';
import doctorsData from '../data/doctors.json';
import prescriptionsData from '../data/prescriptions.json';
import type {
  Booking,
  Doctor,
  LayoutConfig,
  Prescription,
  Slot,
} from '../types';
import { storage } from './storage';
import { isSlotBookable } from '../utils/bookingRules';
import { validateLayoutConfig } from '../utils/configValidation';
type MockSettings = {
  latencyMs: number;
  failure: boolean;
  emptyLists: boolean;
};
let settings: MockSettings = {
  latencyMs: 350,
  failure: false,
  emptyLists: false,
};
export const getMockSettings = () => settings;
export const setMockSettings = (next: Partial<MockSettings>) => {
  settings = { ...settings, ...next };
};
async function simulate() {
  await new Promise(r => setTimeout(r, settings.latencyMs));
  if (settings.failure) throw new Error('Mock network failure. Please retry.');
}
export async function getConfig(
  id: 'normal' | 'diwali' = 'normal',
): Promise<LayoutConfig> {
  try {
    await simulate();
    const cfg =
      (configData as Record<string, LayoutConfig>)[id] ||
      (configData.normal as LayoutConfig);
    if (!validateLayoutConfig(cfg))
      throw new Error('Invalid home layout config');
    await storage.set('last-good-config', cfg);
    return cfg;
  } catch (error) {
    const cached = await storage.get<LayoutConfig | null>(
      'last-good-config',
      null,
    );
    if (cached) return cached;
    return configData.normal as LayoutConfig;
  }
}
export async function getDoctors(): Promise<Doctor[]> {
  await simulate();
  return settings.emptyLists ? [] : (doctorsData as Doctor[]);
}
export async function getSlots(
  doctorId: string,
  date: string,
): Promise<Slot[]> {
  await simulate();
  if (settings.emptyLists) return [];
  const base = ['09:00', '10:30', '12:00', '15:00', '16:30'];
  const existing = await getBookings();
  return base.map((time, index) => {
    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + 30 * 60000);
    const id = `${doctorId}-${date}-${index}`;
    const alreadyBooked = existing.some(
      b => b.slotId === id && b.status === 'confirmed',
    );
    return {
      id,
      doctorId,
      startsAt: start.toISOString(),
      endsAt: end.toISOString(),
      available:
        !(index === 2 && Number(date.slice(-2)) % 2 === 0) && !alreadyBooked,
    };
  });
}
export async function getBookings(): Promise<Booking[]> {
  return storage.get<Booking[]>('bookings', []);
}
export async function createBooking(
  doctor: Doctor,
  slot: Slot,
): Promise<Booking> {
  await simulate();
  const all = await getBookings();
  if (!isSlotBookable(slot, all)) {
    const conflict = new Error(
      '409: This slot was just booked. Please choose another time.',
    );
    Object.assign(conflict, { status: 409 });
    throw conflict;
  }
  const booking: Booking = {
    id: `B${Date.now()}`,
    doctorId: doctor.id,
    doctorName: doctor.name,
    date: slot.startsAt.slice(0, 10),
    slotId: slot.id,
    startsAt: slot.startsAt,
    endsAt: slot.endsAt,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };
  await storage.set('bookings', [booking, ...all]);
  return booking;
}
export async function getPrescriptions(): Promise<Prescription[]> {
  await simulate();
  return settings.emptyLists ? [] : (prescriptionsData as Prescription[]);
}
