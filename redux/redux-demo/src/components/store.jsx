import { configureStore } from '@reduxjs/toolkit'; 
import balanceSlice from './balanceSlice';
import counterSlice from './counterSlice';
import arraySlice from './arraySlice';
import jsonSlice from './jsonSlice';
// import counterSlice from './counterSlice'; 
// import testSlice from './testSlice'; 
export const store = configureStore({ 
  reducer: { 
    // counter: counterSlice, 
    balance: balanceSlice,
    counter: counterSlice,
    marks: arraySlice,
    person: jsonSlice
  }, 
}); 