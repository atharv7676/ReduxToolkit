import { createSlice } from "@reduxjs/toolkit";

export const counterslice = createSlice({
    name:'counter',
    initialState:{
        value:0
    },
    reducers:{
        increment:(state)=>{
            state.value += 1;
        },

        decrement:(state)=>{
            state.value -= 1;
        },
        incrementByAmount:(state, actions)=>{
            state.value += actions.payload
        },
        decrementByAmount:(state, actions)=>{
            state.value -= actions.payload;
        },
        reset:(state,action)=>{
            state.value = action.payload;
        }
    }
})

export const {increment, decrement, incrementByAmount, decrementByAmount, reset} = counterslice.actions

export const counterReducer = counterslice.reducer