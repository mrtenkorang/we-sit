import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import UserRepository from '../services/UserRepository';

// Async thunks
export const fetchUserProfile = createAsyncThunk(
  'user/fetchUserProfile',
  async (userId, { rejectWithValue }) => {
    try {
      const user = await UserRepository.getUserById(userId);
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateUserProfile = createAsyncThunk(
  'user/updateUserProfile',
  async ({ userId, updateData }, { rejectWithValue }) => {
    try {
      await UserRepository.updateUser(userId, updateData);
      const updatedUser = await UserRepository.getUserById(userId);
      return updatedUser;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchSittersByLocation = createAsyncThunk(
  'user/fetchSittersByLocation',
  async (location, { rejectWithValue }) => {
    try {
      const sitters = await UserRepository.getSittersByLocation(location);
      return sitters;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchApprovedSitters = createAsyncThunk(
  'user/fetchApprovedSitters',
  async (_, { rejectWithValue }) => {
    try {
      const sitters = await UserRepository.getApprovedSitters();
      return sitters;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPendingSitters = createAsyncThunk(
  'user/fetchPendingSitters',
  async (_, { rejectWithValue }) => {
    try {
      const sitters = await UserRepository.getPendingSitters();
      return sitters;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const approveSitter = createAsyncThunk(
  'user/approveSitter',
  async (sitterId, { rejectWithValue }) => {
    try {
      await UserRepository.approveSitter(sitterId);
      return sitterId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    sitters: [],
    pendingSitters: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    updateProfile: (state, action) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch User Profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update User Profile
      .addCase(updateUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Sitters by Location
      .addCase(fetchSittersByLocation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSittersByLocation.fulfilled, (state, action) => {
        state.loading = false;
        state.sitters = action.payload;
      })
      .addCase(fetchSittersByLocation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Approved Sitters
      .addCase(fetchApprovedSitters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApprovedSitters.fulfilled, (state, action) => {
        state.loading = false;
        state.sitters = action.payload;
      })
      .addCase(fetchApprovedSitters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Pending Sitters
      .addCase(fetchPendingSitters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingSitters.fulfilled, (state, action) => {
        state.loading = false;
        state.pendingSitters = action.payload;
      })
      .addCase(fetchPendingSitters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Approve Sitter
      .addCase(approveSitter.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(approveSitter.fulfilled, (state, action) => {
        state.loading = false;
        // Remove from pending sitters
        state.pendingSitters = state.pendingSitters.filter(
          sitter => sitter.uid !== action.payload
        );
      })
      .addCase(approveSitter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setProfile, updateProfile } = userSlice.actions;
export default userSlice.reducer;

