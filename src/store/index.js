import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import userReducer from './userSlice';
import bookingReducer from './bookingSlice';
import bidReducer from './bidSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    booking: bookingReducer,
    bid: bidReducer,
  },
});

export default store;

