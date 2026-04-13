
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase'
import React, { useEffect, useState } from 'react'

export default function Singleworker() {
  const { type, id } = useParams()
  const [worker, setWorker] = useState(null)

  useEffect(() => {
    const getWorker = async () => {
      try {
        const docRef = doc(db, type, id)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          setWorker({ id: docSnap.id, ...docSnap.data() })
        } else {
          console.log("No such worker")
        }
      } catch (error) {
        console.log("Error:", error)
      }
    }

    getWorker()
  }, [type, id])

  if (!worker) return <h3>Loading...</h3>
  return (
    <div className="container mt-5 text-center">
      <img
        src={worker.image || "https://picsum.photos/200"}
        alt="product"
        className="card-img-top"
        height="220"
      />
      <h2>{worker.carpentername || worker.name}</h2>
      <p>{worker.role}</p>
      <p>Age: {worker.age}</p>
      <p>Experience: {worker.experience}</p>
      <p>📞 {worker.contactNo}</p>
    </div>
  )
}
