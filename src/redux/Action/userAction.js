import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'
import api from '@/utils/axiosInstance'

const baseuri = 'http://localhost:3000/api'

export const userSignup = createAsyncThunk(
    'user/signup',
    async( user, { rejectWithValue })=>{
        try {
            const { data } = await axios.post(`${baseuri}/signup`,user,{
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

export const userLogin = createAsyncThunk(
    'user/login',
    async( user , {rejectWithValue})=>{
       try {
            const { data } = await axios.post(`${baseuri}/login`,user,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true
            })
            return data;
       } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
       }
    }
)

export const userLogout = createAsyncThunk(
    'user/logout',
    async( _ , {rejectWithValue})=>{
        try {
            const { data } = await axios.get(`${baseuri}/logout`,{
                headers:{'Content-Type':'application/json'},
                withCredentials:true,
            })
            return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.messsage)
            }
        }
    }
)


export const userAuthenticated = createAsyncThunk(
    'user/check',
   async (_, { rejectWithValue }) => {
    try {
      // 🔄 Try to restore session first
      await api.post("/refresh-token");

      // 👤 Then get user
      const { data } = await api.get("/checklogin");

      return data;
        } catch (error) {
            if(error.response){
                return rejectWithValue(error.response.data.message)
            }
        }
    }
)