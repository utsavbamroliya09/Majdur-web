// import React, { useEffect, useState } from 'react'
// import { Link, useNavigate } from 'react-router-dom'
// import { AUTH_ROUTE, USER_ROUTE } from '../constant/RouteConstant';
// import { logoutUser } from '../helper/helper';
// import { onAuthStateChanged } from 'firebase/auth';
// import { auth } from '../firebase';
// import { useFormik } from 'formik';
// import * as  Yup from 'yup'
// import { useDispatch } from 'react-redux';
// import { Addworkeruserside } from '../redux/slices/UserSideWorkerJoinslice';


// export default function Navbar() {
//   const dispatch = useDispatch()
//   const [user, setUser] = useState(null)
//   const navigate = useNavigate()
//   const handleLogout = async () => {
//     await logoutUser()
//     navigate(AUTH_ROUTE.LOGIN)
//   }
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser)
//     })

//     return () => unsub()
//   }, [])

//   const formvalidation = Yup.object({

//     fullname: Yup.string()
//       .required("Full Name is required"),

//     WorkType: Yup.string()
//       .required("worktype is required"),

//     age: Yup.string()
//       .required("Age is required"),
//     // .min(20, "Age must be 20"),

//     contactno: Yup.string()
//       .required("Contactno is required"),

//     experience: Yup.string()
//       .required("Experience is requuired"),

//     salary: Yup.string()
//       .required("salary is required")
//   })
//   const formik = useFormik({
//     initialValues: {
//       fullname: "",
//       WorkType: "",
//       contactno: "",
//       age: "",
//       experience: "",
//       salary: "",
//     },
//     validationSchema: formvalidation,

//     onSubmit: async (values, { resetForm }) => {
//       try {
//         await dispatch(Addworkeruserside(values))
//         alert("Submited")
//       } catch (error) {
//         console.log(error);
//         alert("Error")
//       }
//       resetForm()
//     }
//   })
//   return (
//     <>
//       <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
//         <div className="container-fluid pe-0">
//           <Link className="navbar-brand fw-bold fs-4 text-primary ms-3" to="/">
//             <span> <i><u>MAJDUR</u></i>🙎</span>
//           </Link>
//           <button
//             className="navbar-toggler me-3"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#nav"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>
//           <div className="collapse navbar-collapse position-relative" id="nav">
//             <ul className="navbar-nav text-center gap-lg-3 custom-menu">
//               <li className="nav-item homenav">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.HOME}>Home</Link>
//               </li>
//               <li className="nav-item ">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.PAINTER}>Painter</Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.ELECTRICIAN}>Electrician</Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.CARPENTER}>Carpenter</Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.PLUMBER}>Plumber</Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.PLUMBER}>Plumber</Link>
//               </li>
//               <li className="nav-item">
//                 <Link className="nav-link nav-anim" to={USER_ROUTE.PLUMBER}>Plumber</Link>
//               </li>
//             </ul>
//             <div className="d-flex flex-column flex-lg-row align-items-center gap-2 ms-auto pe-2 mt-3 mt-lg-0">
//               <div className="wrap">
//                 <div className="search">
//                   <input type="text" placeholder="Search..." />
//                   <button>🔍</button>
//                 </div>
//               </div>

//               <Link to={user ? USER_ROUTE.PROFILE : AUTH_ROUTE.LOGIN}>
//                 <button
//                   className="btn btn-primary  px-4 signup-btn w-100 w-lg-auto text-nowrap"
//                 >
//                   {user?.displayName || "Login"}
//                 </button>
//               </Link>
//               <div className="dropdown w-100 w-lg-auto">
//                 <button
//                   className="btn btn-light rounded-pill dropdown-toggle w-100 w-lg-auto"
//                   data-bs-toggle="dropdown"
//                 >
//                   👤profile
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end border-0 shadow">
//                   <li><Link className="dropdown-item" to={USER_ROUTE.PROFILE}>My Profile</Link></li>
//                   <li><button className="dropdown-item"
//                     data-bs-toggle="modal"
//                     data-bs-target="#myModal"
//                   >
//                     Join with Us
//                   </button>
//                   </li>
//                   <li><hr className="dropdown-divider" /></li>
//                   <li>
//                     <button className="dropdown-item text-danger" onClick={handleLogout}>
//                       Logout
//                     </button>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </nav>


//       <div className="modal" tabIndex={-1} id="myModal">
//         <div className="modal-dialog">
//           <div className="modal-content">
//             <div className="modal-header">
//               <h5 className="modal-title">About Your Self</h5>
//               <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
//             </div>
//             <div className="modal-body">
//               <form onSubmit={formik.handleSubmit}>
//                 <div className="fullname">
//                   <label htmlFor="fullname" className='mt-2'>Full Name <span className='text-danger'>*</span></label>
//                   <input type="text"
//                     name="fullname"
//                     className={`form-control ${formik.touched.fullname
//                       ? formik.errors.fullname
//                         ? "is-invalid"
//                         : "is-valid"
//                       : ""}`}
//                     value={formik.values.fullname}
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur} />

//                   {formik.touched.fullname && formik.errors.fullname && (
//                     <p className="invalid-feedback">{formik.errors.fullname}</p>
//                   )}
//                 </div>

//                 <div className="WorkType">
//                   <label htmlFor="WorkType" className='mt-2'>WorkType <span className='text-danger'>*</span></label>
//                   <input type="text"
//                     name="WorkType"
//                     className={`form-control ${formik.touched.WorkType
//                       ? formik.errors.WorkType
//                         ? "is-invalid"
//                         : "is-valid"
//                       : ""}`}
//                     value={formik.values.WorkType}
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur} />

//                   {formik.touched.WorkType && formik.errors.WorkType && (
//                     <p className="invalid-feedback">{formik.errors.WorkType}</p>
//                   )}
//                 </div>

//                 <div className="contactno">
//                   <label htmlFor="contactno" className='mt-2'>Contactno <span className='text-danger'>*</span></label>
//                   <input type="tel"
//                     name="contactno"
//                     className={`form-control ${formik.touched.contactno
//                       ? formik.errors.contactno
//                         ? "is-invalid"
//                         : "is-valid"
//                       : ""}`}
//                     value={formik.values.contactno}
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur} />

//                   {formik.touched.contactno && formik.errors.contactno && (
//                     <p className="invalid-feedback">{formik.errors.contactno}</p>
//                   )}
//                 </div>

//                 <div className="age">
//                   <label htmlFor="age" className='mt-2'>Age <span className='text-danger'>*</span></label>
//                   <input type="number"
//                     name="age"
//                     className={`form-control ${formik.touched.age
//                       ? formik.errors.age
//                         ? "is-invalid"
//                         : "is-valid"
//                       : ""}`}
//                     value={formik.values.age}
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur} />

//                   {formik.touched.age && formik.errors.age && (
//                     <p className="invalid-feedback">{formik.errors.age}</p>
//                   )}
//                 </div>

//                 <div className="Experience">
//                   <label htmlFor="experience" className='mt-2'>Experience <span className='text-danger'>*</span></label>
//                   <input type="text"
//                     name="experience"
//                     className={`form-control ${formik.touched.experience
//                       ? formik.errors.experience
//                         ? "is-invalid"
//                         : "is-valid"
//                       : ""}`}
//                     value={formik.values.experience}
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur} />

//                   {formik.touched.experience && formik.errors.experience && (
//                     <p className="invalid-feedback">{formik.errors.experience}</p>
//                   )}
//                 </div>

//                 <div className="location">
//                   <label htmlFor="location" className='mt-2'>Location</label>
//                   <input type="text"
//                     name="location"
//                     className='form-control' />
//                 </div>

//                 <div className="salary">
//                   <label htmlFor="salary" className='mt-2'>Salary <span className='text-danger'>*</span></label>
//                   <input type="text"
//                     name="salary"
//                     className={`form-control ${formik.touched.salary
//                       ? formik.errors.salary
//                         ? "is-invalid"
//                         : "is-valid"
//                       : ""}`}
//                     value={formik.values.salary}
//                     onChange={formik.handleChange}
//                     onBlur={formik.handleBlur} />

//                   {formik.touched.salary && formik.errors.salary && (
//                     <p className="invalid-feedback">{formik.errors.salary}</p>
//                   )}
//                 </div>

//                 <div className="idproof">
//                   <label htmlFor="idproof" className='mt-2'>Idproof Adharcard/Pancard <span className='text-danger'>*</span></label>
//                   <input type="file"
//                     name="idproof"
//                     className='form-control'
//                   // className={`form-control ${formik.touched.salary
//                   // ? formik.errors.salary
//                   //   ? "is-invalid"
//                   //   : "is-valid"
//                   // : ""}`}
//                   />
//                 </div>

//                 <div className="formbtn mt-3">
//                   <button type='submit' className='btn btn-primary'>submit</button>
//                 </div>
//               </form>
//             </div>

//           </div>
//         </div>
//       </div>
//     </>
//   )
// }


import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AUTH_ROUTE, USER_ROUTE } from '../constant/RouteConstant';
import { logoutUser } from '../helper/helper';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { useFormik } from 'formik';
import * as Yup from 'yup'
import { useDispatch } from 'react-redux';
import { Addworkeruserside } from '../redux/slices/UserSideWorkerJoinslice';

export default function Navbar() {

  const dispatch = useDispatch()
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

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

  const formvalidation = Yup.object({
    fullname: Yup.string().required("Full Name is required"),
    WorkType: Yup.string().required("worktype is required"),
    age: Yup.string().required("Age is required"),
    contactno: Yup.string().required("Contactno is required"),
    experience: Yup.string().required("Experience is requuired"),
    salary: Yup.string().required("salary is required")
  })

  const formik = useFormik({
    initialValues: {
      fullname: "",
      WorkType: "",
      contactno: "",
      age: "",
      experience: "",
      salary: "",
    },
    validationSchema: formvalidation,

    onSubmit: async (values, { resetForm }) => {
      try {
        await dispatch(Addworkeruserside(values))
        alert("Submited")
      } catch (error) {
        alert("Error")
      }
      resetForm()
    }
  })

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
        <div className="container-fluid pe-0">

          {/* LOGO */}
          <Link className="navbar-brand fw-bold fs-4 text-primary ms-3" to="/">
            <span><i><u>MAJDUR</u></i>🙎</span>
          </Link>

          {/* TOGGLE */}
          <button className="navbar-toggler me-3" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse position-relative" id="nav">

            {/* MENU */}
            <ul className="navbar-nav text-center gap-lg-3 custom-menu">

              <li className="nav-item">
                <Link className="nav-link nav-anim" to={USER_ROUTE.HOME}>Home</Link>
              </li>
            
              <li className="nav-item">
                <Link className="nav-link nav-anim" to={USER_ROUTE.DEALS}>Deals & Offers </Link>
              </li>
                <li className="nav-item">
                <Link className="nav-link nav-anim" to={USER_ROUTE.SUPPORT}>Help & Support</Link>
              </li>
              
              {/* WORKERS MEGA MENU */}
              <li className="nav-item dropdown worker-dropdown">
                <span className="nav-link nav-anim">Workers</span>

                <div className="mega-menu p-4">
                  <div className="row text-center">

                    <div className="col-lg-2 col-md-4 col-6">
                      <Link to={USER_ROUTE.PAINTER} className="text-decoration-none">
                        <div className="worker-card">
                          <i className="fas fa-paint-roller"></i>
                          <p className='text-black'>Painter</p>
                        </div>
                      </Link>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <Link to={USER_ROUTE.ELECTRICIAN} className="text-decoration-none">
                        <div className="worker-card">
                          <i className="fas fa-bolt"></i>
                          <p className='text-black'>Electrician</p>
                        </div>
                      </Link>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <Link to={USER_ROUTE.CARPENTER} className="text-decoration-none">
                        <div className="worker-card">
                          <i className="fas fa-hammer"></i>
                          <p className='text-black'>Carpenter</p>
                        </div>
                      </Link>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <Link to={USER_ROUTE.PLUMBER} className="text-decoration-none">
                        <div className="worker-card">
                          <i className="fas fa-wrench"></i>
                          <p className='text-black'>Plumber</p>
                        </div>
                      </Link>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <div className="worker-card" data-bs-toggle="modal" data-bs-target="#myModal">
                        <i className="fas fa-hard-hat"></i>
                        <p className='text-black'>Mason</p>
                      </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <div className="worker-card" data-bs-toggle="modal" data-bs-target="#myModal">
                        <i className="fas fa-tools"></i>
                        <p className='text-black'>Welder</p>
                      </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <div className="worker-card" data-bs-toggle="modal" data-bs-target="#myModal">
                        <i className="fas fa-users"></i>
                        <p className='text-black'>Labour</p>
                      </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <div className="worker-card" data-bs-toggle="modal" data-bs-target="#myModal">
                        <i className="fas fa-car"></i>
                        <p className='text-black'>Driver</p>
                      </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <div className="worker-card" data-bs-toggle="modal" data-bs-target="#myModal">
                        <i className="fas fa-broom"></i>
                        <p className='text-black'>Cleaner</p>
                      </div>
                    </div>

                    <div className="col-lg-2 col-md-4 col-6">
                      <div className="worker-card" data-bs-toggle="modal" data-bs-target="#myModal">
                        <i className="fas fa-shield-alt"></i>
                        <p className='text-black'>Security</p>
                      </div>
                    </div>

                  </div>
                </div>
              </li>


              <li className="nav-item">
                <button
                  className="nav-link nav-anim btn btn-link"
                  data-bs-toggle="modal"
                  data-bs-target="#myModal"
                  style={{ textDecoration: "none" }}
                >
                  <i className="fas fa-handshake me-1"></i> Join With Us
                </button>
              </li>
            </ul>

            {/* RIGHT SIDE */}
            <div className="d-flex flex-column flex-lg-row align-items-center gap-2 ms-auto pe-2 mt-3 mt-lg-0">

              {/* SEARCH */}
              <div className="wrap">
                <div className="search">
                  <input type="text" placeholder="Search..." />
                  <button>🔍</button>
                </div>
              </div>

              <Link to={user ? USER_ROUTE.PROFILE : AUTH_ROUTE.LOGIN}>
                <button className="btn btn-primary px-4 signup-btn w-100 w-lg-auto text-nowrap">
                  {user?.displayName || "Login"}
                </button>
              </Link>

              {/* PROFILE */}
              <div className="dropdown w-100 w-lg-auto">
                <button className="btn btn-light rounded-pill dropdown-toggle w-100 w-lg-auto"
                  data-bs-toggle="dropdown">
                  👤profile
                </button>

                <ul className="dropdown-menu dropdown-menu-end border-0 shadow">
                  <li><Link className="dropdown-item" to={USER_ROUTE.PROFILE}>My Profile</Link></li>

                  <li>
                    <button className="dropdown-item"
                      data-bs-toggle="modal"
                      data-bs-target="#myModal"
                      >
                      Join with Us
                    </button>
                  </li>

                  <li><hr className="dropdown-divider" /></li>

                  <li>
                    <button className="dropdown-item text-danger" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </nav>

      {/* YOUR MODAL (FULL SAME) */}
      <div className="modal" tabIndex={-1} id="myModal">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">About Your Self</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
            </div>
            <div className="modal-body">
              <form onSubmit={formik.handleSubmit}>
                <div className="fullname">
                  <label htmlFor="fullname" className='mt-2'>Full Name <span className='text-danger'>*</span></label>
                  <input type="text"
                    name="fullname"
                    className={`form-control ${formik.touched.fullname
                      ? formik.errors.fullname
                        ? "is-invalid"
                        : "is-valid"
                      : ""}`}
                    value={formik.values.fullname}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} />

                  {formik.touched.fullname && formik.errors.fullname && (
                    <p className="invalid-feedback">{formik.errors.fullname}</p>
                  )}
                </div>

                <div className="WorkType">
                  <label htmlFor="WorkType" className='mt-2'>WorkType <span className='text-danger'>*</span></label>
                  <input type="text"
                    name="WorkType"
                    className={`form-control ${formik.touched.WorkType
                      ? formik.errors.WorkType
                        ? "is-invalid"
                        : "is-valid"
                      : ""}`}
                    value={formik.values.WorkType}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} />

                  {formik.touched.WorkType && formik.errors.WorkType && (
                    <p className="invalid-feedback">{formik.errors.WorkType}</p>
                  )}
                </div>

                <div className="contactno">
                  <label htmlFor="contactno" className='mt-2'>Contactno <span className='text-danger'>*</span></label>
                  <input type="tel"
                    name="contactno"
                    className={`form-control ${formik.touched.contactno
                      ? formik.errors.contactno
                        ? "is-invalid"
                        : "is-valid"
                      : ""}`}
                    value={formik.values.contactno}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} />

                  {formik.touched.contactno && formik.errors.contactno && (
                    <p className="invalid-feedback">{formik.errors.contactno}</p>
                  )}
                </div>

                <div className="age">
                  <label htmlFor="age" className='mt-2'>Age <span className='text-danger'>*</span></label>
                  <input type="number"
                    name="age"
                    className={`form-control ${formik.touched.age
                      ? formik.errors.age
                        ? "is-invalid"
                        : "is-valid"
                      : ""}`}
                    value={formik.values.age}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} />

                  {formik.touched.age && formik.errors.age && (
                    <p className="invalid-feedback">{formik.errors.age}</p>
                  )}
                </div>

                <div className="Experience">
                  <label htmlFor="experience" className='mt-2'>Experience <span className='text-danger'>*</span></label>
                  <input type="text"
                    name="experience"
                    className={`form-control ${formik.touched.experience
                      ? formik.errors.experience
                        ? "is-invalid"
                        : "is-valid"
                      : ""}`}
                    value={formik.values.experience}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} />

                  {formik.touched.experience && formik.errors.experience && (
                    <p className="invalid-feedback">{formik.errors.experience}</p>
                  )}
                </div>

                <div className="location">
                  <label htmlFor="location" className='mt-2'>Location</label>
                  <input type="text"
                    name="location"
                    className='form-control' />
                </div>

                <div className="salary">
                  <label htmlFor="salary" className='mt-2'>Salary <span className='text-danger'>*</span></label>
                  <input type="text"
                    name="salary"
                    className={`form-control ${formik.touched.salary
                      ? formik.errors.salary
                        ? "is-invalid"
                        : "is-valid"
                      : ""}`}
                    value={formik.values.salary}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur} />

                  {formik.touched.salary && formik.errors.salary && (
                    <p className="invalid-feedback">{formik.errors.salary}</p>
                  )}
                </div>

                <div className="idproof">
                  <label htmlFor="idproof" className='mt-2'>Idproof Adharcard/Pancard <span className='text-danger'>*</span></label>
                  <input type="file"
                    name="idproof"
                    className='form-control'
                  // className={`form-control ${formik.touched.salary
                  // ? formik.errors.salary
                  //   ? "is-invalid"
                  //   : "is-valid"
                  // : ""}`}
                  />
                </div>

                <div className="formbtn mt-3">
                  <button type='submit' className='btn btn-primary'>submit</button>
                </div>
              </form>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}