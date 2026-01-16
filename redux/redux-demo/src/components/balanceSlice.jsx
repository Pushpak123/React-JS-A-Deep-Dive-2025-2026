
import { createSlice } from '@reduxjs/toolkit'; 
const balanceSlice = createSlice({
    name:'balance',
    initialState:{
        value:10
    },
    reducers:{
            balanceChange:(state,action) =>{
                state.value = action.payload;
            },
            incrementBalance: (state) =>{
                state.value += 1;
            },
            action1: (state) =>{
                state.value=1000;
            }
    }
});

export const {balanceChange,incrementBalance,action1} = balanceSlice.actions;
export default balanceSlice.reducer;