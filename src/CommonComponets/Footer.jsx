// import React from 'react'
// import { Link } from 'react-router-dom'

// export default function Footer() {
//     return (
//         <section>
//             <footer className="bg-dark text-light pt-5">
//                 <div className="container">
//                     <div className="row text-center text-md-start">

//                         <div className="col-12 col-md-6 col-lg-4 mb-4">
//                             <h5 className="fw-bold">MyBrand</h5>
//                             <p className="small">
//                                 We provide high quality products and services with best customer experience.
//                             </p>
//                         </div>

//                         <div className="col-6 col-md-3 col-lg-2 mb-4">
//                             <h6 className="fw-semibold">Links</h6>
//                             <ul className="list-unstyled">
//                                 <li><Link className="footer-link" to="/">Home</Link></li>
//                                 <li><Link className="footer-link" to="/about">About</Link></li>
//                                 <li><Link className="footer-link" to="/services">Services</Link></li>
//                                 <li><Link className="footer-link" to="/contact">Contact</Link></li>
//                             </ul>
//                         </div>

//                         <div className="col-6 col-md-3 col-lg-3 mb-4">
//                             <h6 className="fw-semibold">Support</h6>
//                             <ul className="list-unstyled">
//                                 <li><Link className="footer-link" to="/faq">FAQ</Link></li>
//                                 <li><Link className="footer-link" to="/privacy">Privacy</Link></li>
//                                 <li><Link className="footer-link" to="/terms">Terms</Link></li>
//                             </ul>
//                         </div>
       
//                         <div className="col-12 col-md-12 col-lg-3 mb-4">
//                             <h6 className="fw-semibold">Follow Us</h6>
//                             <div className="d-flex justify-content-center justify-content-lg-start gap-3 fs-5">
//                                 <Link href="#" className="text-light">
//                                     <i className="fa-brands fa-facebook"></i>
//                                 </Link>
//                                 <Link href="#" className="text-light">
//                                     <i className="fa-brands fa-instagram"></i>
//                                 </Link>
//                                 <Link href="#" className="text-light">
//                                     <i className="fa-brands fa-twitter"></i>
//                                 </Link>
//                                 <Link href="#" className="text-light">
//                                     <i className="fa-brands fa-linkedin"></i>
//                                 </Link>
//                             </div>

//                         </div>
//                     </div>

//                     <hr className="border-secondary" />
   
//                     <div className="text-center pb-3 small">
//                         © {new Date().getFullYear()} MyBrand. All rights reserved.
//                     </div>

//                 </div>
//             </footer>
//         </section>
//     )
// }



import React from "react";

export default function Footer() {
  return (
    <footer className="footer mt-5">
      <div className="container py-5">
        <div className="row">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-primary">
              {/* <i className="fas fa-tools me-2"></i> */}
              🙎MAJDUR
            </h5>
            <p className="text-muted">
              Connecting workers with jobs and helping employers hire easily.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">
              <i className="fas fa-link me-2"></i>Quick Links
            </h6>
            <ul className="list-unstyled">
              <li>
                <a href="/" className="footer-link">
                  <i className="fas fa-home me-2"></i>Home
                </a>
              </li>
              <li>
                <a href="/workers" className="footer-link">
                  <i className="fas fa-users me-2"></i>Workers
                </a>
              </li>
              <li>
                <a href="/contact" className="footer-link">
                  <i className="fas fa-envelope me-2"></i>Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold">
              <i className="fas fa-address-book me-2"></i>Contact
            </h6>
            <p className="text-muted mb-1">
              <i className="fas fa-envelope me-2"></i>info@majdur.com
            </p>
            <p className="text-muted">
              <i className="fas fa-phone me-2"></i>+91 99999 99999
            </p>

            {/* Social Icons */}
            <div className="mt-3">
              <i className="fab fa-facebook me-3 social-icon"></i>
              <i className="fab fa-instagram me-3 social-icon"></i>
              <i className="fab fa-twitter me-3 social-icon"></i>
              <i className="fab fa-linkedin social-icon"></i>
            </div>
          </div>

        </div>

        <hr />

        <div className="text-center">
          <p className="mb-0 text-muted">
            © 2026 Majdur. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}