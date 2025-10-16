import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
    <section style={{width:"100%", overflow:"hidden", height:"450px", backgroundImage:"url('https://img.freepik.com/free-photo/top-view-desk-concept-with-gray-background_23-2148236825.jpg')",backgroundRepeat:"no-repeat", backgroundSize:"cover"}}>
      <div className='row pt-5'>
      <div className='col-12 col-md-4'></div>
      <div className='col-12 col-md-4 border py-5 rounded my-5 text-center'>
        <h2>Designed to get hired</h2>
        <h4>Your skills, your story, your next job - all in one.</h4>
        <Link to={"/resume"}><button className='btn btn-primary'>Make Your Resume</button></Link>
      </div>
      <div className='col-12 col-md-4'></div>

      </div>
    </section>

{/*Tools*/}
    <section>
    <h1 className='text-center p-5'>Tools</h1>
    <div className='row align-items-center'>
      <div className='col-12 col-md-6 p-5'>
      <h4>Resume</h4>
      <p>Create unlimited new resumes and easily edit them afterwards.</p>
      <h4>Cover Letter</h4>
      <p>
        Easily write professional cover letters.
      </p>
      <h4>Jobs</h4>
      <p>Automatically receive new and relevant job postings.</p>
      <h4>Applications</h4>
      <p>Effortlessly manage and track your job Applicationsin an organized manner.</p>
      </div>
      <div className='col-12 col-md-6'>
        <img src='https://enhancv.com/_next/static/images/resume1-041174df8af5a7c1cb31889766691714.webp' style={{width:'500px'}}></img>
      </div>
    </div>
    </section>

    <section style={{width:"100%", overflow:"hidden", height:"450px", backgroundImage:"url('https://img.freepik.com/free-photo/top-view-desk-concept-with-gray-background_23-2148236825.jpg')",backgroundRepeat:"no-repeat", backgroundSize:"cover"}}></section>


    <section>
      <h1 className='text-center p-5'>Testimony</h1>
      <div className='row'>
        <div className='col-12 col-md-6 p-5'>
        <h4>Trusted by professionals worldwide.</h4>
        <p>
At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.

In fact, users who used LiveCareer reported getting hired an average of 48 days faster.

Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
      </div>

      <div className='col-12 col-md-6'>
        <div className='row mb-2 mt-5'>
          <div className='col-3'>
          <img className='w-100' src='https://static.vecteezy.com/system/resources/thumbnails/056/505/190/small/a-woman-in-a-business-suit-standing-with-her-arms-crossed-free-photo.jpeg'></img>
          </div>
          <div className='col-3'>
          <img className='w-100' src='https://static.vecteezy.com/system/resources/thumbnails/056/505/190/small/a-woman-in-a-business-suit-standing-with-her-arms-crossed-free-photo.jpeg'></img>
          </div>
           <div className='col-3'>
          <img className='w-100' src='https://static.vecteezy.com/system/resources/thumbnails/056/505/190/small/a-woman-in-a-business-suit-standing-with-her-arms-crossed-free-photo.jpeg'></img>
          </div>
          <div className='col-3'>
          <img className='w-100' src='https://static.vecteezy.com/system/resources/thumbnails/056/505/190/small/a-woman-in-a-business-suit-standing-with-her-arms-crossed-free-photo.jpeg'></img>
          </div>
      </div>


      <div className='row mb-2 mt-5'>
          <div className='col-3'>
          <img className='w-100' src='https://myshootingphoto.com/wp-content/uploads/2023/04/photo-CV-portrait.jpg'></img>
          </div>
          <div className='col-3'>
          <img className='w-100' src='https://myshootingphoto.com/wp-content/uploads/2023/04/photo-CV-portrait.jpg'></img>
          </div>
           <div className='col-3'>
          <img className='w-100' src='https://myshootingphoto.com/wp-content/uploads/2023/04/photo-CV-portrait.jpg'></img>
          </div>
          <div className='col-3'>
          <img className='w-100' src='https://myshootingphoto.com/wp-content/uploads/2023/04/photo-CV-portrait.jpg'></img>
          </div>
      </div>


      
       <div className='row mb-2 mt-5'>
          <div className='col-3'>
          <img className='w-100' src='https://img.freepik.com/premium-photo/professional-cv-photo-confident-business-woman-formal-attire_981640-67299.jpg'></img>
          </div>
          <div className='col-3'>
          <img className='w-100' src='https://img.freepik.com/premium-photo/professional-cv-photo-confident-business-woman-formal-attire_981640-67299.jpg'></img>
          </div>
           <div className='col-3'>
          <img className='w-100' src='https://img.freepik.com/premium-photo/professional-cv-photo-confident-business-woman-formal-attire_981640-67299.jpg'></img>
          </div>
          <div className='col-3'>
          <img className='w-100' src='https://img.freepik.com/premium-photo/professional-cv-photo-confident-business-woman-formal-attire_981640-67299.jpg'></img>
          </div>
      </div>


        </div>
      </div>
    </section>
    </>
    
    
    
  )
}

export default LandingPage