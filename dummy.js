/**
 * PROFESSIONAL REDUX-PERSIST IMPLEMENTATION EXAMPLE
 * 
 * This file demonstrates how to implement Redux state persistence
 * using the redux-persist library in a professional, production-ready way.
 * 
 * Installation:
 * npm install redux-persist
 */

import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import { combineReducers } from '@reduxjs/toolkit';

// Import your reducers
import toolReducer from './features/tool';
import counterReducer from './features/counter';

// ============================================
// OPTION 1: Persist Only Specific Slices
// ============================================

// Configure persistence for only the toolSlice
const toolPersistConfig = {
  key: 'tool', // Key in localStorage
  storage, // Use localStorage
  // Optional: Whitelist specific fields to persist
  whitelist: ['tools', 'pagination'], // Only persist these fields
  // Optional: Blacklist fields to exclude from persistence
  // blacklist: ['status', 'error'], // Don't persist these fields
};

// Create persisted reducer
const persistedToolReducer = persistReducer(toolPersistConfig, toolReducer);

// Configure the store
export const store = configureStore({
  reducer: {
    counter: counterReducer, // Not persisted
    tool: persistedToolReducer, // Persisted
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types from redux-persist
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Create persistor
export const persistor = persistStore(store);

// ============================================
// OPTION 2: Persist Entire Root State
// ============================================

const rootPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['tool'], // Only persist tool slice from root
  // Or use blacklist to exclude specific slices
  // blacklist: ['counter'],
};

const rootReducer = combineReducers({
  counter: counterReducer,
  tool: toolReducer,
});

const persistedRootReducer = persistReducer(rootPersistConfig, rootReducer);

export const storeWithRootPersistence = configureStore({
  reducer: persistedRootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const rootPersistor = persistStore(storeWithRootPersistence);

// ============================================
// OPTION 3: Using SessionStorage Instead
// ============================================

import storageSession from 'redux-persist/lib/storage/session';

const sessionPersistConfig = {
  key: 'tool',
  storage: storageSession, // Use sessionStorage instead of localStorage
};

const sessionPersistedToolReducer = persistReducer(sessionPersistConfig, toolReducer);

// ============================================
// OPTION 4: Custom Storage Engine
// ============================================

// Create a custom storage engine (e.g., for IndexedDB, AsyncStorage, etc.)
const customStorage = {
  getItem: (key) => {
    return Promise.resolve(localStorage.getItem(key));
  },
  setItem: (key, value) => {
    return Promise.resolve(localStorage.setItem(key, value));
  },
  removeItem: (key) => {
    return Promise.resolve(localStorage.removeItem(key));
  },
};

const customStorageConfig = {
  key: 'tool',
  storage: customStorage,
};

// ============================================
// PROVIDER SETUP (app/providers.tsx)
// ============================================

/*
'use client';

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/store/store';

export function Providers({ children }) {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}
*/

// ============================================
// ADVANCED: Transform State Before Persisting
// ============================================

import { createTransform } from 'redux-persist';

// Transform to encrypt/decrypt state
const encryptTransform = createTransform(
  // Transform state on its way to being serialized and persisted
  (inboundState, key) => {
    // Encrypt or transform the state
    return inboundState;
  },
  // Transform state being rehydrated
  (outboundState, key) => {
    // Decrypt or transform the state
    return outboundState;
  },
  // Define which reducers this transform gets called for
  { whitelist: ['tool'] }
);

const advancedPersistConfig = {
  key: 'tool',
  storage,
  transforms: [encryptTransform],
};

// ============================================
// ADVANCED: Selective Field Persistence
// ============================================

const selectivePersistConfig = {
  key: 'tool',
  storage,
  // Only persist specific nested fields
  whitelist: ['tools', 'pagination'],
  // Or use a function to conditionally persist
  // stateReconciler: (inboundState, originalState) => {
  //   return {
  //     ...originalState,
  //     ...inboundState,
  //     // Custom reconciliation logic
  //   };
  // },
};

// ============================================
// MIGRATION: Handle State Structure Changes
// ============================================

const migrationPersistConfig = {
  key: 'tool',
  storage,
  version: 1, // Current version
  migrate: (state) => {
    // Handle migration from old state structure to new one
    if (state._persist?.version !== 1) {
      // Transform old state to new structure
      return {
        ...state,
        // Add default values for new fields
        // Remove deprecated fields
      };
    }
    return state;
  },
};

// ============================================
// TYPESCRIPT TYPES (if using TypeScript)
// ============================================

/*
import { PersistedState } from 'redux-persist';

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

// For accessing persisted state
type PersistedRootState = RootState & {
  _persist: PersistedState;
};
*/

// ============================================
// MANUAL PERSISTENCE CONTROL
// ============================================

/*
// Purge all persisted state
import { persistor } from '@/store/store';
persistor.purge();

// Pause persistence
persistor.pause();

// Resume persistence
persistor.persist();

// Flush pending state to storage
persistor.flush();
*/

