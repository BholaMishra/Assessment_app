import type { Booking, Slot } from '../types';
export function isSlotBookable(slot: Slot, bookings: Booking[]): boolean {
  return (
    slot.available &&
    !bookings.some(
      booking => booking.slotId === slot.id && booking.status === 'confirmed',
    )
  );
}
