import { collection, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { db } from '../../firebase'
import Navbar from '../../CommonComponets/Navbar'
import Footer from '../../CommonComponets/Footer'
import { useNavigate } from 'react-router-dom'
import { USER_ROUTE } from '../../constant/RouteConstant'

export default function UserCarpenter() {
  const navigate = useNavigate()
  const [carpenter, setcarpenter] = useState([])

  const getCarpenter = async () => {
    try {
      const snapShot = await getDocs(collection(db, "carpenter"))
      const carpenterlist = snapShot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }))
      setcarpenter(carpenterlist)
    }
    catch (error) {
      console.log("Error:", error)
    }
  }

  useEffect(() => {
    getCarpenter()
  }, []) // ✅ FIX

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row d-flex">
          {carpenter.map((item) => (
            <div className="col-md-2 colWidhth mt-4" key={item.id}>
              <div className="card imgcard">

                {/* ✅ IMAGE WILL SHOW */}
                <img
                  src={item.image || "https://picsum.photos/200"}
                  alt="carpenter"
                  className="card-img-top"
                  height="220"
                />

                <div className="card-body text-center">
                  <h5>{item.carpentername}</h5>
                  <p>{item.role}</p>

                  <div className="row">
                    <div className="col">
                      <small>Age</small>
                      <h6>{item.age}</h6>
                    </div>
                    <div className="col">
                      <small>Experience</small>
                      <h6>{item.experience}</h6>
                    </div>
                  </div>

                  <p>📞 {item.contactNo}</p>

                  <button className="btn btn-primary w-100" 
                  onClick={()=>navigate(`${USER_ROUTE.SINGLEWORKER}/carpenter/${item.id}`)}>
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
