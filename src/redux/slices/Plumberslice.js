// import { createAsyncThunk } from "@reduxjs/toolkit";
// import { PRODUCTS_ACTION, SLICE_NAME } from "../../constant/ActionConstant";
// import { addDoc, collection } from "firebase/firestore";
// import { db } from "../../firebase";

// export const AddPlumber = createAsyncThunk(
//     PRODUCTS_ACTION.ADD,
//     async (product) => {
//         try {
//             const payload = {
//                 ...product,
//                 isCreateAt: new Date().toLocaleString(),
//                 isDeleted: false,
//                 isVisible: false,
//                 isUpdated: new Date().toLocaleString()
//             }
//             const docRef = await addDoc(collection(db, "plumber"), payload);
//             return {
//                 id: docRef.id,
//                 ...payload
//             }
//         } catch (error) {
//             console.log(error);
//             throw error;
//         }


//     }
// )
// const plumberslice = ({
//     name: SLICE_NAME.PRODUCTS,
//     initialState: {
//         plumber: [],
//         loading: false,
//         error: null
//     },
//     reducers: {},
//     extraReducers: (builder) => {
//         builder
//             .addCase(AddPlumber.pending, (state) => {
//                 state.loading = true;

//             })
//             .addCase(AddPlumber.fulfilled, (state, action) => {
//                 state.loading = false;
//                 state.plumber.push(action.payload)
//             })
//             .addCase(AddPlumber.rejected, (state, action) => {
//                 state.loading = false;
//                 state.error = action.error.message
//             })
//     }
// })
// export default plumberslice.reducers


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addDoc, collection } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../../firebase";
import { PRODUCTS_ACTION, SLICE_NAME } from "../../constant/ActionConstant";

// ✅ ADD PLUMBER WITH IMAGE
export const AddPlumber = createAsyncThunk(
    PRODUCTS_ACTION.ADD,
    async (product) => {
        try {
            let imageUrl = "";

            // 🔥 Upload Image to Firebase Storage
            if (product.workerimg) {
                const imageRef = ref(
                    storage,
                    `plumber/${Date.now()}_${product.workerimg.name}`
                );

                const snapshot = await uploadBytes(imageRef, product.workerimg);

                imageUrl = await getDownloadURL(snapshot.ref);
            }

            // 🔥 Save Data in Firestore
            const payload = {
                plumbername: product.plumbername,
                experience: product.experience,
                age: product.age,
                contactNo: product.contactNo,
                workerimg: imageUrl,
                isCreateAt: new Date().toLocaleString(),
                isDeleted: false,
                isVisible: false,
                isUpdated: new Date().toLocaleString()
            };

            const docRef = await addDoc(collection(db, "plumber"), payload);

            return {
                id: docRef.id,
                ...payload
            };
        } catch (error) {
            console.log(error);
            throw error;
        }
    }
);

// ✅ SLICE
const plumberslice = createSlice({
    name: SLICE_NAME.PLUMBER,
    initialState: {
        plumber: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(AddPlumber.pending, (state) => {
                state.loading = true;
            })
            .addCase(AddPlumber.fulfilled, (state, action) => {
                state.loading = false;
                state.plumber.push(action.payload);
            })
            .addCase(AddPlumber.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default plumberslice.reducer;