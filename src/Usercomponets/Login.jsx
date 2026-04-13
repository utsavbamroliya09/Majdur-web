// import React from "react"
// import { useNavigate } from "react-router-dom"
// import { signInWithPopup } from "firebase/auth"
// import { doc, getDoc, setDoc } from "firebase/firestore"
// import { auth, db, googleProvider } from "../firebase"
// import { USER_ROUTE } from "../constant/RouteConstant"

// export default function Login() {

//   const navigate = useNavigate()

//   const ADMIN_EMAIL = "utsavbamroliya09@gmail.com"

//   const handleGoogleLogin = async () => {
//     try {

//       // ✅ CORRECT WAY
//       const result = await signInWithPopup(auth, googleProvider)
//       const user = result.user

//       const userRef = doc(db, "users", user.uid)
//       const snap = await getDoc(userRef)

//       if (!snap.exists()) {
//         await setDoc(userRef, {
//           name: user.displayName,
//           email: user.email,
//           photo: user.photoURL,
//           role: user.email === ADMIN_EMAIL ? "admin" : "user"
//         })
//       }

//       const data = (await getDoc(userRef)).data()

//       if (data.role === "admin") {
//         navigate(USER_ROUTE.PRODUCT)
//       } else {
//         navigate("/home")
//       }

//     } catch (error) {
//       console.log("LOGIN ERROR:", error)
//       alert("Google Login Failed ❌")
//     }
//   }

//   return (
//     <>
//    <div className="container d-flex justify-content-center align-items-center vh-100">

//   <div className="card shadow-lg p-4 text-center login-card">

//     <h3 className="fw-bold mb-3">Welcome Back</h3>

//     <p className="text-muted mb-4">
//       Sign in to continue
//     </p>

//     <button
//       className="btn btn-outline-primary d-flex align-items-center justify-content-center gap-2 w-100 py-2 login-btn"
//       onClick={handleGoogleLogin}
//     >
//       <i className="fa-brands fa-google"></i>
//       Sign in with Google
//     </button>

//   </div>

// </div>
//     </>
//   )
// }



import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signInWithPopup } from "firebase/auth"
import { doc, getDoc, setDoc } from "firebase/firestore"
import { auth, db, googleProvider } from "../firebase"
import { USER_ROUTE } from "../constant/RouteConstant"

export default function Login() {

  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const ADMIN_EMAIL = "utsavbamroliya09@gmail.com"

  const handleGoogleLogin = async () => {
    try {
      setLoading(true)

      const result = await signInWithPopup(auth, googleProvider)
      const user = result.user

      const userRef = doc(db, "users", user.uid)
      const snap = await getDoc(userRef)

      if (!snap.exists()) {
        await setDoc(userRef, {
          name: user.displayName,
          email: user.email,
          photo: user.photoURL,
          role: user.email === ADMIN_EMAIL ? "admin" : "user"
        })
      }

      const data = (await getDoc(userRef)).data()

      if (data.role === "admin") {
        navigate(USER_ROUTE.PRODUCT)
      } else {
        navigate("/home")
      }

    } catch (error) {
      alert("Google Login Failed ❌")
    } finally {
      setLoading(false)
    }
  }
  const homepageRedirect = () => {
    return navigate(USER_ROUTE.HOME)
  }
  return (
    <div className="login-bg d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-lg p-4 text-center login-card">
        <h3 className="fw-bold mb-2">Welcome Back 👋</h3>
        <p className="text-muted mb-3">Sign in to continue</p>
          <div className="homePage">
            <button className="back-btn mb-3" onClick={homepageRedirect}>
              <i className="fa-solid fa-arrow-left"></i>
            </button>
          </div>
        <button
          className="btn google-btn d-flex align-items-center justify-content-center gap-2 w-100 py-2"
          onClick={handleGoogleLogin}
          disabled={loading}
        >
        
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm"></span>
              Logging in...
            </>
          ) : (

            <>
              <img
                src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                alt="google"
                className="google-icon"
              />
              Sign in with Google
            </>
          )}
        </button>

      </div>

    </div>
  )
}