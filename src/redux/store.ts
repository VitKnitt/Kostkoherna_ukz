import cartReducer from './cart/cartSlice';
import { configureStore } from '@reduxjs/toolkit';
import priceReducer from './price/priceSlice';
import urlReducer from './url/urlSlice';
import usersReducer from './users/usersSlice';

export const store = configureStore({
  reducer: {
    url: urlReducer,
    users: usersReducer,
    cart: cartReducer,
    price: priceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
