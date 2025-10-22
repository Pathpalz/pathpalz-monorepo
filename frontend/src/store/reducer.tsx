import { combineReducers } from "@reduxjs/toolkit";
import entityReducer from "./entityReducer";

const rootReducer = combineReducers({
  entities: entityReducer,
});
export default rootReducer;
