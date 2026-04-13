import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { USER_ACTION } from '../../constant/ActionConstant'
import { db } from '../../firebase'
import { addDoc, collection, getDocs, query, where } from 'firebase/firestore'

export const addUserData = createAsyncThunk(
    USER_ACTION.LOGIN,
    async (values, { rejectWithValue }) => {
        try {

            // ✅ CLEAN INPUT (VERY IMPORTANT)
            const email = values.email.trim().toLowerCase()
            const password = values.password.trim()

            // 🔥 QUERY FIRESTORE DIRECTLY
            const q = query(
                collection(db, "signuser"),
                where("email", "==", email),
                where("password", "==", password)
            )

            const snapshot = await getDocs(q)

            if (snapshot.empty) {
                return rejectWithValue("Invalid Email or Password ❌")
            }

            let foundUser = null

            snapshot.forEach((docItem) => {
                foundUser = {
                    id: docItem.id,
                    ...docItem.data()
                }
            })

            // 🔥 Store login history
            await addDoc(collection(db, "loginuser"), {
                userId: foundUser.id,
                username: foundUser.username.trim(),
                email: foundUser.email.trim().toLowerCase(),
                role: foundUser.role,
                loginTime: new Date().toLocaleString()
            })

            return foundUser

        } catch (error) {
            return rejectWithValue(error.message)
        }
    }
)

const dataSlice = createSlice({
    name: "auth",

    initialState: {
        currentUser: null,
        loading: false
    },

    reducers: {
        logout: (state) => {
            state.currentUser = null
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(addUserData.pending, (state) => {
                state.loading = true
            })
            .addCase(addUserData.fulfilled, (state, action) => {
                state.loading = false
                state.currentUser = action.payload
            })
            .addCase(addUserData.rejected, (state) => {
                state.loading = false
            })
    }
})

export const { logout } = dataSlice.actions
export default dataSlice.reducer