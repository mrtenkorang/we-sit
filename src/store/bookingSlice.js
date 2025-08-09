import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import BookingRepository from '../services/BookingRepository';
import Booking from '../models/Booking';

// Async thunks
export const createBooking = createAsyncThunk(
  'booking/createBooking',
  async (bookingData, { rejectWithValue }) => {
    try {
      const booking = new Booking(
        null,
        bookingData.parentId,
        null,
        bookingData.date,
        bookingData.startTime,
        bookingData.hours,
        bookingData.children,
        bookingData.location
      );
      
      const bookingId = await BookingRepository.createBooking(booking);
      return { ...booking, id: bookingId };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBookingsByParent = createAsyncThunk(
  'booking/fetchBookingsByParent',
  async (parentId, { rejectWithValue }) => {
    try {
      const bookings = await BookingRepository.getBookingsByParent(parentId);
      return bookings;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBookingsBySitter = createAsyncThunk(
  'booking/fetchBookingsBySitter',
  async (sitterId, { rejectWithValue }) => {
    try {
      const bookings = await BookingRepository.getBookingsBySitter(sitterId);
      return bookings;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchAvailableBookings = createAsyncThunk(
  'booking/fetchAvailableBookings',
  async (location, { rejectWithValue }) => {
    try {
      const bookings = await BookingRepository.getAvailableBookings(location);
      return bookings;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const confirmBooking = createAsyncThunk(
  'booking/confirmBooking',
  async ({ bookingId, sitterId, totalAmount, commission }, { rejectWithValue }) => {
    try {
      await BookingRepository.confirmBooking(bookingId, sitterId, totalAmount, commission);
      const updatedBooking = await BookingRepository.getBookingById(bookingId);
      return updatedBooking;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const completeBooking = createAsyncThunk(
  'booking/completeBooking',
  async (bookingId, { rejectWithValue }) => {
    try {
      await BookingRepository.completeBooking(bookingId);
      const updatedBooking = await BookingRepository.getBookingById(bookingId);
      return updatedBooking;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const cancelBooking = createAsyncThunk(
  'booking/cancelBooking',
  async (bookingId, { rejectWithValue }) => {
    try {
      await BookingRepository.cancelBooking(bookingId);
      const updatedBooking = await BookingRepository.getBookingById(bookingId);
      return updatedBooking;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchAllBookings = createAsyncThunk(
  'booking/fetchAllBookings',
  async (_, { rejectWithValue }) => {
    try {
      const bookings = await BookingRepository.getAllBookings();
      return bookings;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const bookingSlice = createSlice({
  name: 'booking',
  initialState: {
    bookings: [],
    availableBookings: [],
    currentBooking: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentBooking: (state, action) => {
      state.currentBooking = action.payload;
    },
    updateBookingInList: (state, action) => {
      const updatedBooking = action.payload;
      const index = state.bookings.findIndex(booking => booking.id === updatedBooking.id);
      if (index !== -1) {
        state.bookings[index] = updatedBooking;
      }
      
      const availableIndex = state.availableBookings.findIndex(booking => booking.id === updatedBooking.id);
      if (availableIndex !== -1) {
        if (updatedBooking.status === 'open') {
          state.availableBookings[availableIndex] = updatedBooking;
        } else {
          state.availableBookings.splice(availableIndex, 1);
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Booking
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings.unshift(action.payload);
        state.availableBookings.unshift(action.payload);
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Bookings by Parent
      .addCase(fetchBookingsByParent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookingsByParent.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookingsByParent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Bookings by Sitter
      .addCase(fetchBookingsBySitter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookingsBySitter.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookingsBySitter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Available Bookings
      .addCase(fetchAvailableBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAvailableBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.availableBookings = action.payload;
      })
      .addCase(fetchAvailableBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Confirm Booking
      .addCase(confirmBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(confirmBooking.fulfilled, (state, action) => {
        state.loading = false;
        const updatedBooking = action.payload;
        const index = state.bookings.findIndex(booking => booking.id === updatedBooking.id);
        if (index !== -1) {
          state.bookings[index] = updatedBooking;
        }
        // Remove from available bookings
        state.availableBookings = state.availableBookings.filter(
          booking => booking.id !== updatedBooking.id
        );
      })
      .addCase(confirmBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Complete Booking
      .addCase(completeBooking.fulfilled, (state, action) => {
        const updatedBooking = action.payload;
        const index = state.bookings.findIndex(booking => booking.id === updatedBooking.id);
        if (index !== -1) {
          state.bookings[index] = updatedBooking;
        }
      })
      // Cancel Booking
      .addCase(cancelBooking.fulfilled, (state, action) => {
        const updatedBooking = action.payload;
        const index = state.bookings.findIndex(booking => booking.id === updatedBooking.id);
        if (index !== -1) {
          state.bookings[index] = updatedBooking;
        }
        // Remove from available bookings
        state.availableBookings = state.availableBookings.filter(
          booking => booking.id !== updatedBooking.id
        );
      })
      // Fetch All Bookings (Admin)
      .addCase(fetchAllBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchAllBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentBooking, updateBookingInList } = bookingSlice.actions;
export default bookingSlice.reducer;

