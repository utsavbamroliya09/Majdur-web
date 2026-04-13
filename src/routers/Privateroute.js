import { Outlet, Navigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { auth, db } from "../firebase"
import { doc, getDoc } from "firebase/firestore"

const PrivateRouter = () => {

  const [state, setState] = useState({
    loading: true,
    allowed: false
  })

  useEffect(() => {

    const unsub = onAuthStateChanged(auth, async (user) => {

      if (!user) {
        setState({ loading: false, allowed: false })
        return
      }

      const ref = doc(db, "users", user.uid)
      const snap = await getDoc(ref)

      if (snap.exists() && snap.data().role === "admin") {
        setState({ loading: false, allowed: true })
      } else {
        setState({ loading: false, allowed: false })
      }

    })

    return () => unsub()

  }, [])

  if (state.loading) return <h2>Loading...</h2>

  return state.allowed ? <Outlet /> : <Navigate to="/home" />
}

export default PrivateRouter