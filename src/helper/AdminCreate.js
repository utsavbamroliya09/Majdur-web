import React from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { doc, setDoc } from "firebase/firestore"
import { auth, db } from "../firebase"

export default function AdminCreate() {

  const createAdminAuth = async () => {
    try {

      const email = "utsavbamroliya09@gmail.com"


      // 1️⃣ Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      const user = userCredential.user

      // 2️⃣ Save role in Firestore
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        role: "admin"
      })

      console.log("✅ Admin Created Successfully")

    } catch (error) {
      console.log("❌ Error:", error.message)
    }
  }

  return (
    <div className="container text-center mt-5">

      <h2>Create Admin</h2>

      <button
        className="btn btn-primary mt-3"
        onClick={createAdminAuth}
      >
        Create Admin
      </button>

    </div>
  )
}