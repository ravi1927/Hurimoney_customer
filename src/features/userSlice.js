import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  idNumber: '',
  phone: '', 
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIdNumber: (state, action) => {
      state.idNumber = action.payload;
    },
    setPhone: (state, action) => {   // new reducer
      state.phone = action.payload;
    },
  },
});

export const { setIdNumber, setPhone } = userSlice.actions;
export default userSlice.reducer;