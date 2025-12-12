import { create } from 'zustand';

interface BookingState {
    dates: { from: Date | null; to: Date | null };
    guests: number;
    selectedRoomId: string | null;

    setDates: (from: Date | null, to: Date | null) => void;
    setGuests: (count: number) => void;
    selectRoom: (roomId: string) => void;
    resetBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
    dates: { from: null, to: null },
    guests: 1,
    selectedRoomId: null,

    setDates: (from, to) => set({ dates: { from, to } }),
    setGuests: (count) => set({ guests: count }),
    selectRoom: (roomId) => set({ selectedRoomId: roomId }),
    resetBooking: () => set({ dates: { from: null, to: null }, guests: 1, selectedRoomId: null }),
}));
