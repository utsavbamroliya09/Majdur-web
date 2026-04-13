import { Outlet, Navigate, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "../firebase"
import { doc, getDoc } from "firebase/firestore"

const PublicRouter = () => {
  const [state, setState] = useState({
    loading: true,
    user: null,
    role: null
  })

  const location = useLocation()

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setState({ loading: false, user: null, role: null })
        return
      }

      const ref = doc(db, "users", user.uid)
      const snap = await getDoc(ref)

      setState({
        loading: false,
        user,
        role: snap.exists() ? snap.data().role : null
      })
    })

    return () => unsub()
  }, [])

  if (state.loading) return <h2>Loading...</h2>

  // 🔥 Only redirect if user is on LOGIN page
  if (location.pathname === "/login" && state.user) {
    return state.role === "admin"
      ? <Navigate to="/painter" />
      : <Navigate to="/home" />
  }

  return <Outlet />
}

export default PublicRouter