import { configureStore } from '@reduxjs/toolkit';
import api from './middleware/api';
import entityReducer from './entityReducer';

// Create the Redux store directly
export const store = configureStore({
	reducer: entityReducer,

	// Add middleware needed for specific functions
	middleware: (defaultMiddleware) =>
		defaultMiddleware({ serializableCheck: false }).concat(api),
	devTools: true,
});

// Define the types for the store
export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
