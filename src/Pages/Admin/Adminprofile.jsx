import { onAuthStateChanged } from 'firebase/auth';
import React, { useEffect, useState } from 'react'
import { auth } from '../../firebase';
import { logoutUser } from '../../helper/helper';
import { useNavigate } from 'react-router-dom';
import { ADMIN_ROUTE, AUTH_ROUTE } from '../../constant/RouteConstant';

export default function Adminprofile() {
    const navigate = useNavigate()
    const [admin, setadmin] = useState([]);
    useEffect(() => {
        const onsub = onAuthStateChanged(auth, (currentadmin) => {
            setadmin(currentadmin)
        })
        return () => onsub()
    }, [])

    const handleLogout = async () => {
        await logoutUser()
        navigate(AUTH_ROUTE.LOGIN)
    }
    const handleRedirect = () => {
        return navigate(ADMIN_ROUTE.PAINTER)
    }
    return (
        <>
            <div className="card  m-auto mt-5 p-5"
                style={{ width: "410px", boxShadow: "0px 4px 10px rgba(0,0,0,0.3)" }}>
                <div className="cardbody text-center">

                    <i><h1>{admin?.displayName}</h1></i>
                    <div className="backPage">
                        <button className="bg-white border rounded-circle align-items-center justify-content-center"
                            style={{ height: "41px", width: "49px" }}
                            onClick={handleRedirect}>
                            <i className="fa-solid fa-arrow-left"></i>
                        </button>
                    </div>
                    <div className="profilebutton m-auto mt-4">
                        <button className={`btn btn-danger w-25 ${!admin ? "disabled" : ""}`}
                            disabled={!admin}
                            onClick={handleLogout}>Logout
                        </button>
                        <button className={`btn btn-primary ms-2 w-25 ${admin ? "disabled" : ""}`}
                            disabled={admin}
                            onClick={handleLogout}>Login
                        </button>
                    </div>
                </div>

            </div>
        </>
    )
}
