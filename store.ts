import rootReducer from "./rootReducer";
import Reactotron from "./ReactotronConfig";
import { createLogger } from 'redux-logger';
import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import AsyncStorage from '@react-native-async-storage/async-storage'; // new import

const persistConfig = { key: "root", storage: AsyncStorage };
const persistedReducer = persistReducer(persistConfig, rootReducer);

const logger = createLogger({
  collapsed: true,
});

const store = configureStore({
  reducer: persistedReducer,
  enhancers: (getDefaultEnhancers) =>
    getDefaultEnhancers().concat(Reactotron.createEnhancer?.() || []),
});

const persistor = persistStore(store);

export {store, persistor}