import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axiosInstance";

export const apiownderDashboard = createAsyncThunk(
    'apiowner/dashboard',
    async(_ , {rejectWithValue})=>{
        try {
            const { data } = await api.get(`/apiowner`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message);
            }
        }
    }
)


export const userdashboard = createAsyncThunk(
    'user/dashboard',
    async(_ , { rejectWithValue})=>{
        try {
            const { data } = await api.get(`/userdashboard`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)


export const admindashboard = createAsyncThunk(
    'admin/dashboard',
    async( _ , { rejectWithValue})=>{
        try {
            const { data } = await api.get('/admindashboard',{
                headers:{'Content-Type':'application/json'},
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)