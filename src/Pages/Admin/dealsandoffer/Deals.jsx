import React, { useState } from 'react'

export default function Deals() {

  const [formdata, setformdata] = useState({
    offername: "",
    offeradd: "",
    createtime: "",
    endoffertime: "",
  });

  const [deals, setDeals] = useState([]);

  const handleChange = (e) => {
    setformdata({
      ...formdata,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (!formdata.offername || !formdata.offeradd) {
      alert("Please fill all fields");
      return;
    }

    // add deal
    setDeals([...deals, { ...formdata, id: Date.now() }]);

    // reset form
    setformdata({
      offername: "",
      offeradd: "",
      createtime: "",
      endoffertime: "",
    });
  }

  const handleDelete = (id) => {
    setDeals(deals.filter((item) => item.id !== id));
  }

  return (
    <>
      {/* FORM */}
      <div className="card mt-5 w-50 border m-auto shadow">
        <div className="card-body">
          <h4 className="text-center text-success">Create Offer</h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-2">
              <label>Offer Name</label>
              <input
                type="text"
                name='offername'
                className="form-control"
                value={formdata.offername}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label>Offer Details</label>
              <input
                type="text"
                name='offeradd'
                className='form-control'
                value={formdata.offeradd}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label>Start Time</label>
              <input
                type="datetime-local"
                name='createtime'
                className='form-control'
                value={formdata.createtime}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label>End Time</label>
              <input

                type="datetime-local"
                name='endoffertime'
                className='form-control'
                value={formdata.endoffertime}
                onChange={handleChange}

              />
            </div>

            <button className='btn btn-dark mt-3 w-100'>
              Add Deal
            </button>
          </form>
        </div>
      </div>

      {/* DEAL LIST */}
      <div className="container mt-5">
        <div className="row">
          {deals.map((deal) => (
            <div className="col-md-4 mb-3" key={deal.id}>
              <div className="card shadow border-0">
                <div className="card-body text-center">

                  <h5 className="text-primary">{deal.offername}</h5>
                  <p>{deal.offeradd}</p>

                  <p className="text-muted">
                    ⏱ {deal.createtime} - {deal.endoffertime}
                  </p>
                  <p className="text-muted">
                    ⏱ {
                      (() => {
                        const start = new Date(deal.createtime);
                        const end = new Date(deal.endoffertime);

                        const diff = end - start; // milliseconds

                        const hours = Math.floor(diff / (1000 * 60 * 60));
                        const minutes = Math.floor((diff / (1000 * 60)) % 60);

                        return `${hours}h ${minutes}m`;
                      })()
                    }
                  </p>

                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(deal.id)}
                  >
                    Delete
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}