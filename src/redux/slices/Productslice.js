import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { PRODUCTS_ACTION, SLICE_NAME } from '../../constant/ActionConstant'
import { db, storage } from '../../firebase'
import { addDoc, collection } from 'firebase/firestore'
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage'

// ✅ Async thunk (WITH IMAGE)
export const AddProduct = createAsyncThunk(
    PRODUCTS_ACTION.ADD,
    async (product) => {
        try {
            let imageUrl = "";
            // ✅ upload image if exists
            if (product.workerimg) {
                const imageRef = ref(storage, `products/${Date.now()}_${product.workerimg.name}`);
                const snapshot = await uploadBytes(imageRef, product.workerimg);
                imageUrl = await getDownloadURL(snapshot.ref);
            }

            const payload = {
                ...product,
                workerimg: imageUrl,
                createdAt: new Date().toLocaleString(),
                updatedAt: new Date().toLocaleString(),
                isDeleted: false,
                isVisible: false
            };

            const docRef = await addDoc(collection(db, "product"), payload);

            return {
                id: docRef.id,
                ...payload
            };

        } catch (error) {
            throw error;
        }
    }
);

const productslice = createSlice({
    name: SLICE_NAME.PRODUCTS,
    initialState: {
        product: [],
        loading: false,
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(AddProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(AddProduct.fulfilled, (state, action) => {
                state.loading = false;
                state.product.push(action.payload);
            })
            .addCase(AddProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export default productslice.reducer;