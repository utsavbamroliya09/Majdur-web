import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { SIGN_USER, SLICE_NAME } from "../../constant/ActionConstant";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";
import { USER_ROLE } from "../../constant/RouteConstant";

export const NewsignUser = createAsyncThunk(
    SIGN_USER.ADD,
    async (signuser) => {
        const payload ={
            ...signuser,
            role : USER_ROLE.USER
        }
        const docRef = await addDoc(collection(db, "signuser"), payload)
        return {
            id: docRef.id,
            ...payload
        }
    }

)
const signuserSlice = createSlice({
    name: SLICE_NAME.SIGN,
    initialState: {
        signuser: [],
        Loading: false
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(NewsignUser.pending, (state) => {
                state.Loading = true
            })
            .addCase(NewsignUser.fulfilled, (state, action) => {
                state.Loading = false;
                    state.signuser.push(action.payload)
            })
            .addCase(NewsignUser.rejected, (state) => {
                state.Loading = false

            })
    }
})

export default signuserSlice.reducer