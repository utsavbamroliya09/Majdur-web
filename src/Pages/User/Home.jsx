// import React, { useEffect, useState } from 'react'
// import Navbar from '../../CommonComponets/Navbar'
// import Footer from '../../CommonComponets/Footer'
// import { collection, getDocs } from 'firebase/firestore'
// import { db } from '../../firebase'

// export default function Home() {
//     const [worker, setworker] = useState([])

//     useEffect(() => {
//         const GetAllWorker = async () => {
//             try {
//                 const GetCarpentet = await getDocs(collection(db, "carpenter"));
//                 const GetElectrien = await getDocs(collection(db, "electrician"));
//                 const GetPainter = await getDocs(collection(db, "painter"));
//                 const GetPlumber = await getDocs(collection(db, "plumber"));

//                 const carpenters = GetCarpentet.docs.map((doc) => {
//                     const data = doc.data();
//                     return {
//                         id: doc.id,
//                         type: "carpenter",
//                         name: data.carpentername,
//                         ...data
//                     }
//                 });
//                 const electricians = GetElectrien.docs.map((doc) => {
//                     const data = doc.data()
//                     return {
//                         id: doc.id,
//                         type: "electrician",
//                         name: data.electricianname,
//                         ...data
//                     }
//                 });
//                 const painters = GetPainter.docs.map((doc) => {
//                     const data = doc.data()
//                     return {
//                         id: doc.id,
//                         type: "painter",
//                         name: data.paintername,
//                         ...data
//                     }
//                 });
//                 const plumbers = GetPlumber.docs.map((doc) => {
//                     const data = doc.data()
//                     return {
//                         id: doc.id,
//                         type: "plumber",
//                         name: data.plumbername,
//                         ...data
//                     }
//                 });
//                 const AllWorker = [...carpenters, ...electricians, ...painters, ...plumbers]
//                 setworker(AllWorker)
//             }
//             catch (error) { 
//                 console.log("Error:", error);
//             }
//         }
//         GetAllWorker()
//     }, [])

//     return (
//         <>
//             <Navbar />

//             <div className="container-fluid">
//                 <div className="row d-flex">

//                     {worker.map((item) => (
//                         <div className="col-md-2 colWidhth mt-4" key={item.id}>

//                             <div className="card imgcard">

//                                 <img
//                                     src={item.image || "https://picsum.photos/200"}
//                                     alt="product"
//                                     className="card-img-top"
//                                     height="220"
//                                 />

//                                 <div className="card-body text-center">

//                                     <h5 className="fw-bold mb-1">
//                                         {item.name}
//                                     </h5>

//                                     <p className="text-muted mb-3">
//                                         {item.role}
//                                     </p>

//                                     <div className="row text-center mb-2">

//                                         <div className="col">
//                                             <div className="bg-light rounded p-1">
//                                                 <small className="text-muted">Age</small>
//                                                 <h6 className="mb-0 fw-bold">
//                                                     {item.age}
//                                                 </h6>
//                                             </div>
//                                         </div>

//                                         <div className="col">
//                                             <div className="bg-light rounded p-1">
//                                                 <small className="text-muted">Experience</small>
//                                                 <h6 className="mb-0 fw-bold">
//                                                     {item.experience}
//                                                 </h6>
//                                             </div>
//                                         </div>

//                                     </div>

//                                     <p className="mb-2 mt-2">
//                                         <i className="fa-solid fa-phone me-2 text-primary"></i>
//                                         {item.contactNo}
//                                     </p>

//                                     <button className="btn btn-primary w-100 rounded-pill">
//                                         Connect Us
//                                     </button>

//                                 </div>
//                             </div>

//                         </div>
//                     ))}

//                 </div>
//             </div>

//             <Footer />
//         </>
//     )
// }


import React from "react";
import Footer from "../../CommonComponets/Footer";
import Navbar from "../../CommonComponets/Navbar";


export default function Home() {
    return (
        <div>
            <Navbar />
            {/* HERO */}
            <section className="hero2 d-flex align-items-center">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-md-6" data-aos="fade-right">
                            <h1 className="fw-bold">
                                Hire Workers <span className="text-warning">Fast & Easy</span>
                            </h1>
                            <p className="mt-3">
                                Majdur helps you find skilled workers near you in seconds.
                            </p>
                            <button className="btn btn-warning mt-3 px-4">Explore Now</button>
                        </div>

                        <div className="col-md-6 text-center" data-aos="fade-left">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
                                alt="workers"
                                className="img-fluid hero-img"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* STATS */}
            <section className="py-5 text-center bg-light">
                <div className="container">
                    <div className="row">

                        <div className="col-md-4" data-aos="zoom-in">
                            <h2 className="text-warning fw-bold">500+</h2>
                            <p>Workers Available</p>
                        </div>

                        <div className="col-md-4" data-aos="zoom-in" data-aos-delay="200">
                            <h2 className="text-warning fw-bold">200+</h2>
                            <p>Jobs Completed</p>
                        </div>

                        <div className="col-md-4" data-aos="zoom-in" data-aos-delay="400">
                            <h2 className="text-warning fw-bold">100%</h2>
                            <p>Trusted Platform</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* SERVICES GRID */}
            <section className="py-5">
                <div className="container">
                    <h2 className="text-center mb-5">What We Offer</h2>
                    <div className="row g-4">
                        <div className="col-md-3" data-aos="flip-up">
                            <div className="service-box text-center p-4">
                                <i className="fas fa-helmet-safety fa-2x mb-3 text-warning"></i>
                                <h6>Skilled Workers</h6>
                            </div>
                        </div>
                        <div className="col-md-3" data-aos="flip-up" data-aos-delay="100">
                            <div className="service-box text-center p-4">
                                <i className="fas fa-map-marker-alt fa-2x mb-3 text-warning"></i>
                                <h6>Nearby Search</h6>
                            </div>
                        </div>
                        <div className="col-md-3" data-aos="flip-up" data-aos-delay="200">
                            <div className="service-box text-center p-4">
                                <i className="fas fa-calendar-check fa-2x mb-3 text-warning"></i>
                                <h6>Easy Booking</h6>
                            </div>
                        </div>

                        <div className="col-md-3" data-aos="flip-up" data-aos-delay="300">
                            <div className="service-box text-center p-4">
                                <i className="fas fa-star fa-2x mb-3 text-warning"></i>
                                <h6>Top Rated</h6>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* WORK FLOW */}
            <section className="workflow py-5 text-black text-center">
                <div className="container">
                    <h2 className="mb-5">How It Works</h2>

                    <div className="row">

                        <div className="col-md-4" data-aos="fade-up">
                            <div className="step">
                                <h3>1</h3>
                                <p className="text-black">Search Workers</p>
                            </div>
                        </div>

                        <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
                            <div className="step">
                                <h3>2</h3>
                                <p className="text-black">Contact Them</p>
                            </div>
                        </div>

                        <div className="col-md-4" data-aos="fade-up" data-aos-delay="400">
                            <div className="step">
                                <h3>3</h3>
                                <p className="text-black">Get Work Done</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            <section className="cta text-center py-5">
                <div className="container" data-aos="zoom-in">
                    <h2>Start Hiring Today</h2>
                    <button className="btn btn-dark mt-3 px-4"
                        data-bs-toggle="modal"
                        data-bs-target="#myModal">Get Started</button>
                </div>
            </section>
            <Footer />
        </div>
    );
}