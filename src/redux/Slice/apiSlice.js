import { createSlice } from "@reduxjs/toolkit";
import { addapis, apiList, deleteapis, editapis, ownerapis } from "../Action/apiAction";


const initialState ={
    apis:[],
    api:[],
    apiloading:false,
    apimessage:null,
    apierror:null,
}

const apiSlice = createSlice({
    name:'api',
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        // 1. all api list 
        builder.addCase(apiList.pending,(state)=>{
            state.apiloading = true;
            state.apimessage = null;
            state.apierror = null;
        }).addCase(apiList.fulfilled,(state,action)=>{
            state.apiloading = false;
            state.apis = action.payload.apidoc;
        }).addCase(apiList.rejected,(state,action)=>{
            state.apiloading = false;
            state.apierror = action.payload;
        });

        //2. owner apis
        builder.addCase(ownerapis.pending,(state)=>{
            state.apiloading = true;
            state.apimessage = null;
            state.apierror = null;
        }).addCase(ownerapis.fulfilled,(state,action)=>{
            state.apiloading = false;
            state.apimessage = action.payload.message;
            state.api = action.payload.apidoc;
        }).addCase(ownerapis.rejected,(state,action)=>{
            state.apiloading = false;
            state.apierror = action.payload;
        });


        // 3. add apis
        builder.addCase(addapis.pending,(state)=>{
            state.apiloading = true;
            state.apimessage = null;
            state.apierror = null;
        }).addCase(addapis.fulfilled,(state,action)=>{
            state.apiloading = false;
            state.apimessage = action.payload.message;
            state.api.push(action.payload.apidoc)
            state.apis.push(action.payload.apidoc)
        }).addCase(addapis.rejected,(state,action)=>{
            state.apiloading = false;
            state.apierror = action.payload;
        });

        // 4. update apis
        builder.addCase(editapis.pending,(state)=>{
            state.apiloading = true;
            state.apimessage = null;
            state.error = null;
        }).addCase(editapis.fulfilled,(state,action)=>{
            state.apiloading = false;
            state.apimessage = action.payload.message;
            state.apis = state.apis.map((a)=>a._id === action.payload.apidoc._id ?
                          action.payload.apidoc: a )
            state.api = state.api.map((a)=>a._id === action.payload.apidoc._id ?
                          action.payload.apidoc: a )
        }).addCase(editapis.rejected,(state,action)=>{
            state.apiloading = false;
            state.apierror = action.payload;
        });

        // 5. delete apis
        builder.addCase(deleteapis.pending,(state)=>{
            state.apiloading = true;
            state.apimessage = null;
            state.apierror = null;
        }).addCase(deleteapis.fulfilled,(state,action)=>{
            state.apiloading = false;
            state.apis = state.apis.filter((a)=>a._id !== action.payload.apidoc._id)
            state.api = state.api.filter((a)=>a._id !== action.payload.apidoc._id)
        }).addCase(deleteapis.rejected,(state,action)=>{
            state.apiloading = false;
            state.error = action.payload;
        })
    }
})

export default apiSlice.reducer;