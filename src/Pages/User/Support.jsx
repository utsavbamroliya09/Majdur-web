import React from "react";
import Footer from '../../CommonComponets/Footer'
import Navbar from "../../CommonComponets/Navbar";

export default function Support() {
    return (
        <>
            <Navbar />
            <div className="support">
                <div className="container py-4">
                    <div className="text-center mb-4">
                        <h2>🆘 Help & Support</h2>
                        <p className="text-muted">
                            We are here to help you anytime. Choose an option below.
                        </p>
                    </div>
                    <div className="row g-3 mb-4">

                        <div className="col-6 col-md-3">
                            <div className="card shadow-sm text-center p-3 action-card">
                                📞
                                <h6 className="mt-2">Call Support</h6>
                            </div>
                        </div>

                        {/* <div className="col-6 col-md-3">
                            <div className="card shadow-sm text-center p-3 action-card">
                                💬
                                <h6 className="mt-2">Live Chat</h6>
                            </div>
                        </div> */}

                        <div className="col-6 col-md-3">
                            <div className="card shadow-sm text-center p-3 action-card">
                                📧
                                <h6 className="mt-2">Email Us</h6>
                            </div>
                        </div>
                        <div className="col-6 col-md-3">
                            <div className="card shadow-sm text-center p-3 action-card text-danger">
                                🚨
                                <h6 className="mt-2">Emergency</h6>
                            </div>
                        </div>
                    </div>
                    <div className="card shadow-sm mb-5">


                        <div className="card shadow-sm support-info-card">
                            <div className="card-body">

                                {/* TITLE */}
                                <h5 className="mb-3">📞 Contact Information</h5>
                                <p className="text-muted mb-4">
                                    Reach us anytime for help or emergencies
                                </p>

                                {/* GRID INFO */}
                                <div className="row g-3">

                                    <div className="col-md-6">
                                        <div className="info-box">
                                            <div className="icon">📱</div>
                                            <div>
                                                <h6>Call Support</h6>
                                                <p>+91 98987 98989</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-6">
                                        <div className="info-box">
                                            <div className="icon">📧</div>
                                            <div>
                                                <h6>Email Us</h6>
                                                <p>majdur@gmail.com</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="info-box emergency">
                                            <div className="icon">🚨</div>
                                            <div>
                                                <h6>Emergency Line</h6>
                                                <p>21459870</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="card shadow-sm complaint-card">
                        <div className="card-body">

                            {/* HEADER */}
                            <div className="complaint-header">
                                <h4>🚨 Raise a Complaint</h4>
                                <p>We will resolve your issue within 24 hours</p>
                            </div>

                            {/* FORM */}
                            <div className="row g-2">

                                <div className="col-md-6">
                                    <input className="form-control complaint-input" placeholder="👤 Your Name" />
                                </div>

                                <div className="col-md-6">
                                    <input className="form-control complaint-input" placeholder="🔖 Booking ID" />
                                </div>

                                <div className="col-12">
                                    <select className="form-control complaint-input">
                                        <option>Select Issue Type</option>
                                        <option>Worker Not Arrived</option>
                                        <option>Payment Issue</option>
                                        <option>Bad Service</option>
                                        <option>Refund Issue</option>
                                        <option>Late Arrival</option>
                                    </select>
                                </div>

                                <div className="col-12">
                                    <textarea
                                        className="form-control complaint-input"
                                        rows="4"
                                        placeholder="✍️ Describe your issue in detail..."
                                    ></textarea>
                                </div>

                                <div className="col-12">
                                    <button className="btn complaint-btn w-100">
                                        🚀 Submit Complaint
                                    </button>
                                </div>

                            </div>

                        </div>
                    </div>

                </div>

            </div>
            <Footer />
        </>
    );
}