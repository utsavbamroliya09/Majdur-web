import React, { useEffect, useState } from 'react'
import Footer from '../../CommonComponets/Footer'
import Navbar from '../../CommonComponets/Navbar'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase'
import { USER_ROUTE } from '../../constant/RouteConstant'
import { useNavigate } from 'react-router-dom'

export default function UserPlumber() {
  const navigate = useNavigate()
  const [plumber, setplumber] = useState([])
  const getPlumber = async () => {
    try {
      const snapShot = await getDocs(collection(db, "plumber"))
      const plumberlist = snapShot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }))
      setplumber(plumberlist)
    }
    catch (error) {
      console.log("Error:", error)
    }
  }
  useEffect(() => {
    getPlumber()
  }, [])
  return (
    <>

      <Navbar />
      <div className="container-fluid">
        <div className="row d-flex">
          {plumber.map((item) => (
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
                    {item.plumbername}
                  </h5>
                  <p className="text-muted mb-3">
                    {item.role}
                  </p>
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
                  onClick={()=>navigate(`${USER_ROUTE.SINGLEWORKER}/plumber/${item.id}`)}>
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
