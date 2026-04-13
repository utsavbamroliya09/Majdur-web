import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../../firebase';
import Navbar from '../../CommonComponets/Navbar';
import Footer from '../../CommonComponets/Footer';
import { useNavigate } from 'react-router-dom';
import { USER_ROUTE } from '../../constant/RouteConstant';

export default function UserPainter() {
  const navigate = useNavigate()
    const [painter, setpainter] = useState([])
     const getpainter = async () => {
       try {
        //  debugger;
         const snapShot = await getDocs(collection(db, "painter"))
         const painterlist = snapShot.docs.map((doc) => ({
           id: doc.id,
           ...doc.data()
         }))
         setpainter(painterlist)
         console.log(painterlist);
         
       }
       catch (error) {
         console.log("Error:", error)
       }
     }
     useEffect(() => {
       getpainter()
     }, [])

    return (
   <>
 
       <Navbar />
       <div className="container-fluid">
         <div className="row d-flex">
           {painter.map((item) => (
             <div className="col-md-2 colWidhth mt-4" key={item.id}>
               <div className="card imgcard">
                 <img
                   src={item.image || "https://picsum.photos/200"}
                   alt="product"
                   className="card-img-top"
                   height="220"
                 />
                 <div className="card-body text-center">
                   <h5 className="fw-bold mb-1">
                     {item.paintername}
                   </h5>
                   {/* <p className="text-muted mb-3">
                     {item.role}
                   </p> */}
                   <div className="row text-center mb-2">
 
                     <div className="col">
                       <div className="bg-light rounded p-1">
                         <small>Age</small>
                         <h6>{item.age}</h6>
                       </div>
                     </div>
                     <div className="col">
                       <div className="bg-light rounded p-1">
                         <small>Experience</small>
                         <h6>{item.experience}</h6>
                       </div>
                     </div>
                   </div>
                   <p>
                     📞 {item.contactNo}
                   </p>
                   <button className="btn btn-primary w-100 rounded-pill"
                   onClick={()=>navigate(`${USER_ROUTE.SINGLEWORKER}/painter/${item.id}`)}>
                     Connect Us
                   </button>
                 </div>
               </div>
             </div>
           ))}
 
         </div>
       </div>
       <Footer />
     </>
    )
}