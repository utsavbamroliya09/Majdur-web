import { configureStore } from "@reduxjs/toolkit";
import userReducer from './redux/slices/Signuserslice'
import productReducer from './redux/slices/Productslice'
import authReducer from './redux/slices/Userdataslice'
import plumberReducer from './redux/slices/Plumberslice'
import carpenterReducer from './redux/slices/Carpenterslice'
import electricianReducer from './redux/slices/Electricianslice'
import painterReducer from "./redux/slices/Painterslice";
import workerReducer from "./redux/slices/UserSideWorkerJoinslice"


export const store = configureStore({
    reducer : {
        auth : userReducer,
        Login: authReducer,
        products : productReducer,
        carpenter: carpenterReducer,
        plumber : plumberReducer,
        electrician: electricianReducer,
        painter: painterReducer,
        workeruserside : workerReducer,


    }
})