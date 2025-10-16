import React from 'react'
import { Link } from 'react-router-dom'

function ResumeGenerator() {
  return (
    <div className='container-fluid'>
    <h1 className='text-center mt-5'>create a job-winning Resume in minutes</h1>
    <div className='row mt-5'>
    <div className='col-1'></div>
    <div className='col-4 border shadow rounded p-5 text-center'>
      <h4>Add your information</h4>
      <p>Add pre-written examples to each section</p>
      <h5>step 1</h5>
    </div>

    <div className='col-2'></div>
    <div className='col-4 border shadow rounded p-5 text-center'>
      <h4>Download your Resume</h4>
      <p>Download and start applying</p>
      <h5>step 2</h5>
      
    </div>
    <div className='text-center m-4'>
      <Link to={"/form"} className='btn btn-success'>Let's Start</Link>
    </div>

    </div>
    </div>
  )
}

export default ResumeGenerator