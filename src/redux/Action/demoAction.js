import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/utils/axiosInstance";
import axios from "axios";


export const authenticatekey = createAsyncThunk(
    'key/authenticate',
    async({url, key}, { rejectWithValue })=>{
        try {
            const { data } = await axios.get(`${url}`,{
                headers:{
                    'Content-Type':'application/json',
                    'x-api-key':key
                },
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