import React from 'react'
import Adminnav from '../CommanComponets/Adminnav';
import { useDispatch } from 'react-redux';
import { Addcarpenter } from '../../../redux/slices/Carpenterslice';
import { useFormik } from 'formik';
import * as  Yup from 'yup'

export default function Carpenter() {

    const dispatch = useDispatch()
    const formValidation = Yup.object({
        carpentername: Yup.string().required("carpentername is required"),
        experience: Yup.string().required("experience is required"),
        age: Yup.string().required('Age is required'),
        role: Yup.string().required('role is required'),
        contactNo: Yup.string().required("Contact no is required"),
    });

    const formik = useFormik({
        initialValues: {
            carpentername: "",
            experience: "",
            age: "",
            contactNo: "",
            role : "",
            workerimg: null   // ✅ added image field
        },
        validationSchema: formValidation,

        onSubmit: async (values, { resetForm }) => {
            try {
                await dispatch(Addcarpenter(values))
                console.log(values);
                alert("submitted")
            }
            catch (error) {
                console.log(error);
                alert("Error")
            }
            
            resetForm()
        }

    });
    return (
        <section>
            <Adminnav />
            <div className="container">
                <div className="card w-50 m-auto mt-5">
                    <div className="catd-title">
                        <h2 className='text-center mt-2'>Add Carpenter</h2>
                    </div>

                    <form onSubmit={formik.handleSubmit} autoComplete='off'>
                        <div className="card-body">

                            {/* Name */}
                            <div className="carpentername">
                                <label>Full name</label>
                                <input
                                    type="text"
                                    name="carpentername"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.carpentername}
                                    className={`form-control ${formik.touched.carpentername
                                        ? formik.errors.carpentername
                                            ? "is-invalid"
                                            : "is-valid"
                                        : ""}`}
                                />
                                {formik.touched.carpentername && formik.errors.carpentername && (
                                    <p className="invalid-feedback">{formik.errors.carpentername}</p>
                                )}
                            </div>

                            {/* Age */}
                            <div className="age">
                                <label>Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    className={`form-control ${formik.touched.age
                                        ? formik.errors.age
                                            ? "is-invalid"
                                            : "is-valid"
                                        : ""}`}
                                    value={formik.values.age}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                />
                                {formik.touched.age && formik.errors.age && (
                                    <p className="invalid-feedback">{formik.errors.age}</p>
                                )}
                            </div>

                            {/* Contact */}
                            <div className="contactNo">
                                <label>Contact No</label>
                                <input
                                    type="tel"
                                    name="contactNo"
                                    className={`form-control ${formik.touched.contactNo
                                        ? formik.errors.contactNo
                                            ? "is-invalid"
                                            : "is-valid"
                                        : ""}`}
                                    value={formik.values.contactNo}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                />
                                {formik.touched.contactNo && formik.errors.contactNo && (
                                    <p className="invalid-feedback">{formik.errors.contactNo}</p>
                                )}
                            </div>

                            {/* Experience */}
                            <div className="experience">
                                <label>Experience/Fresher</label>
                                <input
                                    type="text"
                                    name="experience"
                                    className={`form-control ${formik.touched.experience
                                        ? formik.errors.experience
                                            ? "is-invalid"
                                            : "is-valid"
                                        : ""}`}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.experience}
                                />
                                {formik.touched.experience && formik.errors.experience && (
                                    <p className="invalid-feedback">{formik.errors.experience}</p>
                                )}
                            </div>
                            {/* ROLE */}
                            <div className="role">
                                <label>role</label>
                                <input
                                    type="text"
                                    name="role"
                                    className={`form-control ${formik.touched.role
                                        ? formik.errors.role
                                            ? "is-invalid"
                                            : "is-valid"
                                        : ""}`}
                                    value={formik.values.role}
                                    onBlur={formik.handleBlur}
                                    onChange={formik.handleChange}
                                />
                                {formik.touched.role && formik.errors.role && (
                                    <p className="invalid-feedback">{formik.errors.role}</p>
                                )}
                            </div>

                            {/* Image Upload */}
                            <div className="image">
                                <label>Upload Image</label>
                                <input
                                    type="file"
                                    name="workerimg"
                                    className="form-control"
                                    onChange={(e) => {
                                        formik.setFieldValue("workerimg", e.target.files[0]);
                                    }}
                                />
                            </div>

                            <button type='submit' className='btn btn-primary w-100 mt-3'>
                                Submit
                            </button>

                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}
