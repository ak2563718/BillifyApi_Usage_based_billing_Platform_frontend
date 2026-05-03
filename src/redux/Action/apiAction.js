import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "@/utils/axiosInstance";



export const apiList = createAsyncThunk(
    'list/api',
    async(_, { rejectWithValue})=>{
        try {
            const { data } = await api.get(`/allapi`,{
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


export const ownerapis = createAsyncThunk(
    'owner/api',
    async(_, {rejectWithValue})=>{
        try {
            const {data} = await api.get(`/ownerapi`,{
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


export const addapis = createAsyncThunk(
    'add/api',
    async( form, {rejectWithValue})=>{
        try {
            const {data} = await api.post(`/addapi`,form,{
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


export const editapis = createAsyncThunk(
    'update/api',
    async( {form, id}, {rejectWithValue})=>{
        try {
            const {data} = await api.patch(`/updateapi/${id}`,form,{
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

export const deleteapis = createAsyncThunk(
    'delete/api',
    async( id, {rejectWithValue})=>{
        try {
            const {data} = await api.delete(`/deleteapi/${id}`,{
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


