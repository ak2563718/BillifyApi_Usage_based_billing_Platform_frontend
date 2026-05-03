import { createSlice } from "@reduxjs/toolkit";
import { authenticatekey } from "../Action/demoAction";
import { clearmessage } from "./userSlice";

const initialState ={
    demoloading :false,
    data:[],
    demomessage:null,
    demoerror:null,
}

const demoSlice = createSlice({
    name:'demo',
    initialState,
    reducers:{
       cleardemomessage:(state)=>{
        state.demomessage = null;
        state.demoerror = null;
       }
    },
    extraReducers:(builder)=>{
        // 1. demo api working
        builder.addCase(authenticatekey.pending,(state)=>{
            state.demoloading = true;
            state.demomessage = null;
            state.demoerror = null;
        }).addCase(authenticatekey.fulfilled,(state,action)=>{
            state.demoloading = false;
            state.demomessage = action.payload.message;
            state.data = action.payload.url;
        }).addCase(authenticatekey.rejected,(state,action)=>{
            state.demoerror = action.payload;
        })
    }
})

export const { cleardemomessage } = demoSlice.actions
export default demoSlice.reducer;