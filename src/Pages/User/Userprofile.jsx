import { onAuthStateChanged } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { auth } from '../../firebase'
import { logoutUser } from '../../helper/helper'
import { AUTH_ROUTE, USER_ROUTE } from '../../constant/RouteConstant'
import { useNavigate } from 'react-router-dom'

export default function Userprofile() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    useEffect(() => {
        const unsub = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
        })
        return () => unsub()
    }, [])
    const handleLogout = async () => {
        await logoutUser()
        navigate(AUTH_ROUTE.LOGIN)
    }
    const handleLogin = () => {
        navigate(AUTH_ROUTE.LOGIN)
    }
    const homepageRedirect = () => {
        return navigate(USER_ROUTE.HOME)
    }
    return (
        <>
            {/* <div className="card  m-auto mt-5 p-5"
                style={{ width: "410px", boxShadow: "0px 4px 10px rgba(0,0,0,0.3)" }}>
                <div className="cardbody text-center">
                    <i><h1>{user?.displayName || "login first"}</h1></i>

                    <div className="homePage">
                        <button className="bg-white border rounded-circle align-items-center justify-content-center"
                            style={{ height: "41px", width: "49px" }} 
                            onClick={homepageRedirect}>
                            <i className="fa-solid fa-arrow-left"></i>
                        </button>
                    </div>
                    <div className="profilebutton m-auto mt-3">
                        <button className={`btn btn-danger  ${!user ? "disabled" : ""}`}
                            disabled={!user}
                            onClick={handleLogout}>Logout
                        </button>
                        <button className={`btn btn-primary ms-2 ${user ? "disabled" : ""}`}
                            disabled={user}
                            onClick={handleLogin}
                        >

                            Login
                        </button>
                    </div>
                </div>

            </div> */}
           <div className="userprofile-bg d-flex justify-content-center align-items-center vh-100">
                <div className="card profile-card m-auto mt-5 p-5 userprofile">
                    <div className="cardbody text-center">
                        {/* SIMPLE AVATAR */}
                        <div className="simple-avatar ring-avatar">
                            <i className="fa-solid fa-user"></i>
                        </div>
                        {/* NAME */}
                        <h2 className="profile-name mt-3">
                            {user?.displayName || "Guest User"}
                        </h2>
                        {/* SMALL TEXT */}
                        <p className="profile-subtitle">
                            {user ? "Welcome back 👋" : "Please login to continue"}
                        </p>
                        {/* BACK BUTTON */}
                        <div className="homePage">
                            <button className="back-btn" onClick={homepageRedirect}>
                                <i className="fa-solid fa-arrow-left"></i>
                            </button>
                        </div>

                        {/* BUTTONS */}
                        <div className="profilebutton m-auto mt-4">
                            <button
                                className={`btn btn-danger logout-btn ${!user ? "disabled" : ""}`}
                                disabled={!user}
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                            <button
                                className={`btn btn-primary ms-2 login-btn ${user ? "disabled" : ""}`}
                                disabled={user}
                                onClick={handleLogin}
                            >
                                Login
                            </button>
                        </div>
                    </div>
                </div>
                </div>
        </>
    )
}
