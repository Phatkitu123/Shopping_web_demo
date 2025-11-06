import { combineSlices } from "@reduxjs/toolkit";
import userSlice from "./features/userSlice";
import  cartSlice  from "./features/cartSlice";

const rootReducer = combineSlices({
  // chứa những slice reducer
  user: userSlice,
  cart: cartSlice,
});
export default rootReducer;
