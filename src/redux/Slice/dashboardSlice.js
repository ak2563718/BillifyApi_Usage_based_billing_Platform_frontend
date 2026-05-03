import { createSlice } from "@reduxjs/toolkit";
import { admindashboard, apiownderDashboard, userdashboard } from "../Action/dashboardAction";


const initialState ={
    ownerdata:[],
    userdata:[],
    admindata:[],
    loading : false,
    message: null,
    error:null,
}

const dashboardSlice = createSlice({
    name:'dashboard',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        // 1. api dashboard
        builder.addCase(apiownderDashboard.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(apiownderDashboard.fulfilled,(state,action)=>{
            state.loading = false;
            state.ownerdata = action.payload;
        }).addCase(apiownderDashboard.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });


        // 2. user Dashboard
        builder.addCase(userdashboard.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userdashboard.fulfilled,(state,action)=>{
            state.loading = false;
            state.userdata = action.payload;
        }).addCase(userdashboard.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload.error;
        });

        
        // 3. admin Dashboard
        builder.addCase(admindashboard.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(admindashboard.fulfilled,(state,action)=>{
            state.loading = false;
            state.admindata = action.payload;
        }).addCase(admindashboard.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload.error;
        })
    }
})


export default dashboardSlice.reducer;