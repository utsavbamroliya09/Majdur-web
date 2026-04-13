import { createAsyncThunk } from "@reduxjs/toolkit";
import { PRODUCTS_ACTION, SLICE_NAME } from "../../constant/ActionConstant";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../../firebase";


export const AddElectrician = createAsyncThunk(
    PRODUCTS_ACTION.ADD,
    async (product) => {
        try {
            const payload = {
                ...product,
                isCreateAt: new Date().toLocaleString(),
                isDeleted: false,
                isVisible: false,
                isUpdated: new Date().toLocaleString()
            };
            const docRef = await addDoc(collection(db, "electrician"), payload)
            return {
                id: docRef.id,
                ...payload
            }

        } catch (error) {
            console.log(error);
            throw error;

        }

    }
);

const electricianslice = ({
    name: SLICE_NAME.ELECTRIEN,
    initialState: {
        electrician: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(AddElectrician.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(AddElectrician.fulfilled, (state, action) => {
                state.loading = false;
                state.electrician.push(action.payload)
            })
            .addCase(AddElectrician.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    }
});
export default electricianslice.reducers

