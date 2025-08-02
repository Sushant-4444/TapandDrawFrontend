// redux/slices/couponSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  coupon: null, // holds the applied coupon object
};

const couponSlice = createSlice({
  name: 'coupon',
  initialState,
  reducers: {
    setCoupons: (state, action) => {
      state.coupon = action.payload; // payload should be the full coupon object
    },
    resetCoupon: (state) => {
      state.coupon = null;
    },
  },
});

export const { setCoupons, resetCoupon } = couponSlice.actions;
export default couponSlice.reducer;
