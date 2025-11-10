import Cookies from 'js-cookie';
import { createSlice } from '@reduxjs/toolkit';
import type { Item } from '@/src/types/shopTypes';
import type { PayloadAction } from '@reduxjs/toolkit';

let initialState: Item[] = [];
try {
  const cookieData = Cookies.get('items-in-cart');
  if (cookieData) {
    initialState = JSON.parse(cookieData);
  }
} catch (e) {
  console.log('Chyba při načítání cookies:', e);
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart: (state, action: PayloadAction<Item>) => {
      const item = action.payload;
      state.push(item);
      Cookies.set('items-in-cart', JSON.stringify(state), { expires: 1 });
    },
    removeItemFromCart: (state, action: PayloadAction<{ id: number; size?: string }>) => {
      const { id, size } = action.payload;

      const index = state.findIndex((item: Item) => item.id === id && item.size === size);
      if (index !== -1) {
        state.splice(index, 1); // smaže pouze jeden konkrétní výskyt
        Cookies.set('items-in-cart', JSON.stringify(state), { expires: 1 });
      }

      return state;
    },
    emptyCart: (state) => {
      state.length = 0;
      Cookies.set('items-in-cart', JSON.stringify(state), { expires: 1 });
    },
  },
});

export const { addItemToCart, removeItemFromCart, emptyCart } = cartSlice.actions;
export default cartSlice.reducer;
