import { createSlice } from '@reduxjs/toolkit'
import { userAuthenticated, userLogin, userLogout, userSignup } from '../Action/userAction';

const initialState ={
    users:[],
    user:{},
    islogin:false,
    loading:false,
    message:null,
    error:null,
    logout:false,
}

const userSlice = createSlice({
    name:"user",
    initialState,
    reducers:{
        clearmessage:(state)=>{
            state.message = null;
            state.error = null;
        }
    },
    extraReducers:(builder)=>{
        // 1. Signup User
        builder.addCase(userSignup.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userSignup.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.users = state.users.unshift(action.payload.user)
            state.user = action.payload.user;
        }).addCase(userSignup.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 2.Login User 
        builder.addCase(userLogin.pending,(state)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userLogin.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.user = action.payload.user;
            state.islogin = true;
            state.logout = false;
        }).addCase(userLogin.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 3.Logout User
        builder.addCase(userLogout.pending,(state,action)=>{
            state.loading = true;
            state.message = null;
            state.error = null;
        }).addCase(userLogout.fulfilled,(state,action)=>{
            state.loading = false;
            state.message = action.payload.message;
            state.user = {};
            state.islogin = false;
            state.logout = true;
        }).addCase(userLogout.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload;
        });

        // 4. CheckAuthentication User
        builder.addCase(userAuthenticated.pending,(state)=>{
            state.loading = true;
        }).addCase(userAuthenticated.fulfilled,(state,action)=>{
            state.loading = false;
            state.islogin = true;
            state.user = action.payload.user;
        }).addCase(userAuthenticated.rejected,(state,action)=>{
            state.loading = false;
            state.islogin = false;
        })
    }
})

export const {clearmessage} = userSlice.actions;
export default userSlice.reducer;