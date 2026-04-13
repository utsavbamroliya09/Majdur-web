import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../../../firebase';
import Adminnav from '../CommanComponets/Adminnav';
import Footer from '../../../CommonComponets/Footer';

export default function WorkAddbyuser() {
  const [worker, setworker] = useState([]);

  const getWorker = async () => {
    try {
      const snapShot = await getDocs(collection(db, "worker"))
      const worketlist = snapShot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }))
      setworker(worketlist)
    } catch (error) {
      console.log("Error:", error)
    }
  }
  useEffect(() => {
    getWorker()
  })
  return (
    <>
      <Adminnav />
      <div className="container-fluid">
        <div className="row d-flex">
          {worker.map((item) => (
            <div className="col-md-2 colWidhth mt-4" key={item.id}>
              <div className="card admincard ">
                {/* ✅ IMAGE WILL SHOW */}
                <img
                  src={item.image || "https://picsum.photos/200"}
                  alt="carpenter"
                  className="card-img-top"
                  height="220"
                />
                <div className="card-body text-center">
                  <h5>{item.fullname}</h5>
                  <p className="text-muted">
                    <p>{item.WorkType}</p>
                  </p>
                  <div className="row">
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

                    <div className="col mt-2">
                      <div className="bg-light rounded p-1">
                        <small>salary</small>
                        <h6>{item.salary}</h6>
                      </div>
                    </div>
                  </div>

                  <p className='mt-2'>📞 {item.contactno}</p>

                  <button className="btn btn-primary w-100">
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
