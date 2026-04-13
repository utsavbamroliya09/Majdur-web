import { useFormik } from 'formik';
import * as  Yup from 'yup'
import React from 'react'
import { AddPlumber } from '../../../redux/slices/Plumberslice';
import { useDispatch } from 'react-redux';
import Adminnav from '../CommanComponets/Adminnav';

export default function Addplumber() {
    const dispatch = useDispatch()
    const formValidation = Yup.object({
        plumbername: Yup.string().required("plumbername is required"),
        experience: Yup.string().required("experience is required"),
        age: Yup.string().required('Age is required'),
        contactNo: Yup.string().required("Contact no is required"),
    });

    const formik = useFormik({
        initialValues: {
            plumbername: "",
            experience: "",
            age: "",
            contactNo: "",
            workerimg: null
        },
        validationSchema: formValidation,

        onSubmit: async (values, { resetForm }) => {
            try {
                await dispatch(AddPlumber(values))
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
                        <h2 className='text-center mt-2'>Add Plumber</h2>
                    </div>

                    <form onSubmit={formik.handleSubmit} autoComplete='off'>
                        <div className="card-body">

                            {/* Name */}
                            <div className="plumbername">
                                <label>Full name</label>
                                <input
                                    type="text"
                                    name="plumbername"
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    value={formik.values.plumbername}
                                    className={`form-control ${formik.touched.plumbername
                                        ? formik.errors.plumbername
                                            ? "is-invalid"
                                            : "is-valid"
                                        : ""}`}
                                />
                                {formik.touched.plumbername && formik.errors.plumbername && (
                                    <p className="invalid-feedback">{formik.errors.plumbername}</p>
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
