import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ADMIN_ROUTE, AUTH_ROUTE} from '../../../constant/RouteConstant'
import { logoutUser } from '../../../helper/helper'
import { auth } from '../../../firebase'
import { onAuthStateChanged } from 'firebase/auth'

export default function Adminnav() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const handleLogout = async () => {
    await logoutUser()
    navigate(AUTH_ROUTE.LOGIN)
  }
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })

    return () => unsub()
  }, [])
  return (
    <>

      <nav className="navbar navbar-expand-lg bg-white shadow-sm ">
        <div className="container-fluid pe-0">

          {/* Logo */}
          <Link className="navbar-brand fw-bold fs-4 text-primary ms-3" to="/">
            <span> <i><u>MAJDUR</u></i>🙎</span>
          </Link>

          {/* Toggle */}
          <button
            className="navbar-toggler me-3"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Content */}
          <div className="collapse navbar-collapse position-relative" id="nav">

            {/* Menu (Perfect Center) */}
            <ul className="navbar-nav mx-auto text-center gap-lg-4 position-lg-absolute start-50 translate-middle-lg-x">
              <li className="nav-item homenav">
                <Link className="nav-link nav-anim" to={ADMIN_ROUTE.PAINTER}>Painter</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-anim" to={ADMIN_ROUTE.ELECTRICIAN}>Electrician</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-anim" to={ADMIN_ROUTE.CARPENTER}>Carpenter</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link nav-anim" to={ADMIN_ROUTE.PLUMBER}>Plumber</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link nav-anim" to={ADMIN_ROUTE.DEALS}>Deals</Link>
              </li>
               <li className="nav-item">
                <Link className="nav-link nav-anim" to={ADMIN_ROUTE.WORKER}>WokerUserside</Link>
              </li>
            </ul>

            {/* Right Side */}
            <div className="d-flex flex-column flex-lg-row align-items-center gap-2 ms-auto pe-2 mt-3 mt-lg-0">


              <div className="wrap">
                <div className="search">
                  <input type="text" placeholder="Search..." />
                  <button>🔍</button>
                </div>
              </div>

              <Link to={AUTH_ROUTE.LOGIN}>
                <button className="btn btn-outline-primary rounded-pill px-4 adminbtn w-lg-auto">
                  {user?.displayName || "Login"}
                </button>
              </Link>

              {/* <Link to={AUTH_ROUTE.SIGN}>
              <button className="btn btn-primary rounded-pill px-4 signup-btn w-100 w-lg-auto text-nowrap">
                Sign Up
              </button>
            </Link> */}

              <div className="dropdown w-100 w-lg-auto">
                <button
                  className="btn btn-light rounded-pill dropdown-toggle w-100 w-lg-auto"
                  data-bs-toggle="dropdown"
                >
                  👤 {"profile"}
                </button>

                <ul className="dropdown-menu dropdown-menu-end border-0 shadow">
                  <li><Link className="dropdown-item" to={ADMIN_ROUTE.PROFILE}>My Profile</Link></li>
                  <li><Link className="dropdown-item" to="/settings">Settings</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout} >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
