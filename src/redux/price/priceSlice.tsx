import type { Item, Product } from '@/src/types/shopTypes';
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PriceType } from '@/src/types/shopTypes';
import type { RootState } from '../store';

const initialState: PriceType = {
  value: 0,
};

const priceSlice = createSlice({
  name: 'price',
  initialState,
  reducers: {
    setPrice: (state, action: PayloadAction<number>) => {
      state.value = action.payload;
    },
    calculateTotalPrice: (state, action: PayloadAction<{ items: Item[]; products: Product[] }>) => {
      const { items, products } = action.payload;
      state.value = items.reduce((acc, item) => {
        const product = products.find((p) => p.id === item.id);
        return acc + (product?.price ?? 0);
      }, 0);
    },
  },
});

export const { setPrice, calculateTotalPrice } = priceSlice.actions;

export const selectPrice = (state: RootState): number => state.price.value;

export default priceSlice.reducer;
