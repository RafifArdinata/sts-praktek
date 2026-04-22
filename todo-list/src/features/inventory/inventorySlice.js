import { createSlice } from "@reduxjs/toolkit";

const inventorySlice = createSlice({
  name: "inventory",
  initialState: [],
  reducers: {
    addItem: (state, action) => {
      const { name, qty } = action.payload;
      state.push({
        id: Date.now(),
        name,
        qty: Number(qty),
      });
    },
    deleteItem: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },
  },
});

export const { addItem, deleteItem } = inventorySlice.actions;
export default inventorySlice.reducer;