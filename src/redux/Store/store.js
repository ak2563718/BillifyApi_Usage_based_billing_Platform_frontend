import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../Slice/userSlice'
import apiReducer from '../Slice/apiSlice'
import demoReducer from '../Slice/demoSlice'
import dashboardReducer from '../Slice/dashboardSlice'

const store = configureStore({
    reducer:{
        user: userReducer,
        api: apiReducer,
        demo: demoReducer,
        dashboard: dashboardReducer,
    }
})

export default store;