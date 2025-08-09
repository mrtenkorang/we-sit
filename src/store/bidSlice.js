import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import BidRepository from '../services/BidRepository';
import Bid from '../models/Bid';

// Async thunks
export const createBid = createAsyncThunk(
  'bid/createBid',
  async (bidData, { rejectWithValue }) => {
    try {
      const bid = new Bid(
        null,
        bidData.bookingId,
        bidData.sitterId,
        bidData.proposedRate,
        bidData.reason
      );
      
      const bidId = await BidRepository.createBid(bid);
      return { ...bid, id: bidId };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBidsByBooking = createAsyncThunk(
  'bid/fetchBidsByBooking',
  async (bookingId, { rejectWithValue }) => {
    try {
      const bids = await BidRepository.getBidsByBooking(bookingId);
      return bids;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBidsBySitter = createAsyncThunk(
  'bid/fetchBidsBySitter',
  async (sitterId, { rejectWithValue }) => {
    try {
      const bids = await BidRepository.getBidsBySitter(sitterId);
      return bids;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const acceptBid = createAsyncThunk(
  'bid/acceptBid',
  async ({ bidId, bookingId }, { rejectWithValue }) => {
    try {
      await BidRepository.acceptBid(bidId);
      await BidRepository.rejectAllOtherBids(bookingId, bidId);
      
      const updatedBid = await BidRepository.getBidById(bidId);
      return updatedBid;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const rejectBid = createAsyncThunk(
  'bid/rejectBid',
  async (bidId, { rejectWithValue }) => {
    try {
      await BidRepository.rejectBid(bidId);
      const updatedBid = await BidRepository.getBidById(bidId);
      return updatedBid;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const checkExistingBid = createAsyncThunk(
  'bid/checkExistingBid',
  async ({ sitterId, bookingId }, { rejectWithValue }) => {
    try {
      const hasExistingBid = await BidRepository.hasSitterBidOnBooking(sitterId, bookingId);
      return hasExistingBid;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const bidSlice = createSlice({
  name: 'bid',
  initialState: {
    bids: [],
    sitterBids: [],
    hasExistingBid: false,
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setBids: (state, action) => {
      state.bids = action.payload;
    },
    addBid: (state, action) => {
      state.bids.push(action.payload);
    },
    updateBidInList: (state, action) => {
      const updatedBid = action.payload;
      const index = state.bids.findIndex(bid => bid.id === updatedBid.id);
      if (index !== -1) {
        state.bids[index] = updatedBid;
      }
      
      const sitterIndex = state.sitterBids.findIndex(bid => bid.id === updatedBid.id);
      if (sitterIndex !== -1) {
        state.sitterBids[sitterIndex] = updatedBid;
      }
    },
    clearBids: (state) => {
      state.bids = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Bid
      .addCase(createBid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBid.fulfilled, (state, action) => {
        state.loading = false;
        state.bids.push(action.payload);
        state.sitterBids.push(action.payload);
        state.hasExistingBid = true;
      })
      .addCase(createBid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Bids by Booking
      .addCase(fetchBidsByBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBidsByBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.bids = action.payload;
      })
      .addCase(fetchBidsByBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Bids by Sitter
      .addCase(fetchBidsBySitter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBidsBySitter.fulfilled, (state, action) => {
        state.loading = false;
        state.sitterBids = action.payload;
      })
      .addCase(fetchBidsBySitter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Accept Bid
      .addCase(acceptBid.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(acceptBid.fulfilled, (state, action) => {
        state.loading = false;
        const updatedBid = action.payload;
        const index = state.bids.findIndex(bid => bid.id === updatedBid.id);
        if (index !== -1) {
          state.bids[index] = updatedBid;
        }
      })
      .addCase(acceptBid.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Reject Bid
      .addCase(rejectBid.fulfilled, (state, action) => {
        const updatedBid = action.payload;
        const index = state.bids.findIndex(bid => bid.id === updatedBid.id);
        if (index !== -1) {
          state.bids[index] = updatedBid;
        }
      })
      // Check Existing Bid
      .addCase(checkExistingBid.fulfilled, (state, action) => {
        state.hasExistingBid = action.payload;
      });
  },
});

export const { clearError, setBids, addBid, updateBidInList, clearBids } = bidSlice.actions;
export default bidSlice.reducer;

