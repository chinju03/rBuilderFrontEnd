import React from 'react'
import { Link } from 'react-router-dom'


function LandingPage() {
  return (
    <>
      <section style={{ width: "100%", backgroundSize: "cover", backgroundAttachment:"fixed", overflowX: "hidden", height: "450px", backgroundImage: "url('https://www.resumehelp.com/wp-content/themes/contentberg-child/assets/images/cta/cta1-bg-desktop.png')" }}>
        <div className='row mt-5' >
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 border py-5 rounded my-5 text-center'>
            <h1>Designed To Get Hired</h1>
            <p>Your skills, your story, your next job - all in one.</p>
            <Link to={"/resume"}>
              <button className='btn btn-primary'>Make Your Resume</button>
            </Link>
            <div className='col-12 col-md-4'></div>
          </div>


        </div>
      </section>

      <section className='p-5'>
        <h1 className='text-center'>Tools</h1>
        <div className='row align-items-center'>
          <div className='col-12 col-md-6 p-5'>
            <h1>Resume</h1>
            <p>create unlimited new reasume</p>
            <h1>Cover Letter</h1>
            <p>Easily write letter</p>
            <h1>Jobs</h1>
            <p>Lorem ipsum dolor sit amet, consectetur ade!</p>
            <h1>Applications</h1>
            <p>Effortessty manage and track your job</p>
          </div>
          <div className='col-12 col-md-6'>
            <img className='w-75 ms-6' src="https://cdn-images.zety.com/images/zety/landings/builder/in/resume-builder-template@2x.png" alt="" />
          </div>
        </div>
      </section>

      <section style={{ width: "100%", backgroundSize: "cover",backgroundAttachment:"fixed", overflowX: "hidden", height: "450px",backgroundPosition: "center", backgroundImage: "url('https://images.resumgo.com/2021/09/MARLO-Geometric-Resume-Template-ResumGO.png')" }}>

      </section>


    </>
  )
}

export default LandingPage