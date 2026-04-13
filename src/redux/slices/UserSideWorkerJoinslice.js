import { createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import { PRODUCTS_ACTION, SLICE_NAME } from "../../constant/ActionConstant";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";

export const Addworkeruserside = createAsyncThunk(
    
    PRODUCTS_ACTION.ADD,
    async (user) => {
        // debugger;
        try {
            const payload = {
                ...user,
                createdAt: new Date().toLocaleString(),
                updatedAt: new Date().toLocaleString(),
                isDeleted: false,
                isVisible: false
            };
            const docRef = await addDoc(collection(db, "worker"), payload);
            return {
                id: docRef.id,
                ...payload
            }
        } catch (error) {
            throw error;
        }
    }
);

const Workeruserslice = createSlice({
    name: SLICE_NAME.USERSIDEWORKERADD,
    initialState: {
        worker: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(Addworkeruserside.pending, (state) => {
                state.loading = true;
            })
            .addCase(Addworkeruserside.fulfilled, (state, action) => {
                state.loading = false;
                state.worker.push(action.payload);
            })
            .addCase(Addworkeruserside.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    }
})

export default Workeruserslice.reducer;