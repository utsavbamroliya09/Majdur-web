import { useFormik } from 'formik'
import React from 'react'
import { useDispatch } from 'react-redux'
import * as Yup from 'yup'
import { NewsignUser } from '../redux/slices/Signuserslice'
import { Link, useNavigate } from 'react-router-dom'
import { AUTH_ROUTE } from '../constant/RouteConstant'

export default function Sign() {
    
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const formValidation = Yup.object({
        username: Yup.string()
            .required("Username is required"),

        email: Yup.string()
            .email("Invalid Email")
            .required("Email is required"),

        password: Yup.string()
            .min(6, "Password must be 6 charcter")
            .required('Password is required')
    })
    const formik = useFormik({
        initialValues: {
            username: "",
            email: "",
            password: "",
        },
        validationSchema: formValidation,
        onSubmit: async (values, { resetForm }) => {
            console.log("SUBMIT WORKING", values)

            try {
                await dispatch(NewsignUser(values)).unwrap()
                alert("submitted ✅")
                navigate(AUTH_ROUTE.LOGIN)

            } catch (error) {
                console.log(error)
                alert("Error occurred ❌")
            }

            resetForm()
        }
    })
    return (
        <section> <section>
             <div className="container">
                <div className="card w-50 m-auto mt-5">
                    <div className="catd-title">
                        <h2 className='text-center mt-2'>Sign Form</h2>
                    </div>
                    <form onSubmit={formik.handleSubmit} autoComplete='off'>
                        <div className="card-body">
                            <div className="username">
                                <label htmlFor="username">Username</label>
                                <input type="text"
                                    name="username"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.username}
                                    className={`form-control ${formik.touched.username ? formik.errors.username ? "is-invalid" : "is-valid" : ""}`} />
                                {
                                    formik.touched.username && formik.errors.username
                                    && (
                                        <p className="invalid-feedback">{formik.errors.username}</p>
                                    )
                                }
                            </div>
                            <div className="email">
                                <label htmlFor="email" className='mt-3'>Email</label>
                                <input type="email"
                                    name="email"
                                    className={`form-control ${formik.touched.email ? formik.errors.email ? "is-invalid" : "is-valid" : ""}`}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.email} />
                                {
                                    formik.touched.email && formik.errors.email &&
                                    (
                                        <p className="invalid-feedback">{formik.errors.email}</p>
                                    )
                                }
                            </div>
                            <div className="password">
                                <label htmlFor="password" className='mt-3'>Password</label>
                                <input type="password"
                                    name="password"
                                    className={`form-control
                                         ${formik.touched.password ?
                                            formik.errors.password ?
                                                "is-invalid" : "is-valid" : ""}`}
                                    value={formik.values.password}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange} />
                                {
                                    formik.touched.password && formik.errors.password &&
                                    (
                                        <p className="invalid-feedback">{formik.errors.password}</p>
                                    )
                                }
                                <Link to={AUTH_ROUTE.LOGIN}>
                                    Login?
                                </Link>
                            </div>
                            <button type='submit' className='btn btn-primary w-100 mt-3'>Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
        </section>
    )
}
