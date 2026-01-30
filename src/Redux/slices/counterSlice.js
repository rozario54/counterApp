import { createSlice } from "@reduxjs/toolkit";

const counterslice = createSlice({
    name: "counter",
    initialState: {
        count: 0
    },

    reducers: {
        increment: (state) => {
            state.count++
        },
        reset: (state) => {
            state.count = 0
        },
        decrement: (state) => {
            state.count--
        },
        incrementByAmount:(state,payload)=>{
            state.count+=parseInt(payload.payload)
        }
    }

})
export default counterslice.reducer

export const {increment,reset,decrement,incrementByAmount}=counterslice.actions
