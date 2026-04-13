import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { PRODUCTS_ACTION, SLICE_NAME } from "../../constant/ActionConstant";
import { addDoc, collection } from "firebase/firestore";
import { db, storage } from "../../firebase"; // ✅ IMPORT STORAGE

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export const Addcarpenter = createAsyncThunk(
  PRODUCTS_ACTION.ADD,
  async (product) => {
    try {
      let imageUrl = "";

      // ✅ Upload Image
      if (product.workerimg) {
        const imageRef = ref(
          storage,
          `carpenter/${Date.now()}_${product.workerimg.name}`
        );

        await uploadBytes(imageRef, product.workerimg);

        imageUrl = await getDownloadURL(imageRef);
      }

      // ✅ Save in Firestore
      const payload = {
        carpentername: product.carpentername,
        experience: product.experience,
        age: product.age,
        contactNo: product.contactNo,
        role: product.role,
        image: imageUrl,
        isCreateAt: new Date().toLocaleString(),
        isDeleted: false,
        isVisible: false,
        isUpdated: new Date().toLocaleString()
      };

      const docRef = await addDoc(collection(db, "carpenter"), payload);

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

const carpenterslice = createSlice({
  name: SLICE_NAME.CARPENTER,
  initialState: {
    carpenter: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(Addcarpenter.pending, (state) => {
        state.loading = true;
      })
      .addCase(Addcarpenter.fulfilled, (state, action) => {
        state.loading = false;
        state.carpenter.push(action.payload);
      })
      .addCase(Addcarpenter.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  }
});

export default carpenterslice.reducer;