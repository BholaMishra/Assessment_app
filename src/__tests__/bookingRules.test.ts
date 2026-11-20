import { isSlotBookable } from '../utils/bookingRules';
import { Booking, Slot } from '../types';
const slot:Slot={id:'d1-2026-11-21-0',doctorId:'d1',startsAt:'2026-11-21T09:00:00.000Z',endsAt:'2026-11-21T09:30:00.000Z',available:true};
describe('booking availability',()=>{
  it('allows an available slot when not already booked',()=>expect(isSlotBookable(slot,[])).toBe(true));
  it('rejects a slot already confirmed by another booking',()=>{
    const booking={id:'b1',doctorId:'d1',doctorName:'Dr A',date:'2026-11-21',slotId:slot.id,startsAt:slot.startsAt,endsAt:slot.endsAt,status:'confirmed',createdAt:''} as Booking;
    expect(isSlotBookable(slot,[booking])).toBe(false);
  });
  it('rejects a slot marked unavailable',()=>expect(isSlotBookable({...slot,available:false},[])).toBe(false));
});
