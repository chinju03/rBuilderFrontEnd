import React, { useState } from 'react'
import Preview from '../Components/Preview'
import Steps from '../Components/Steps'



function Form() {
  const [isResumeAdded, setIsResumeAdded] = useState(false)
  const [resumeId , setIsResumeId] = useState("")


  const [userInput, setuserInput] = useState({
    profesionalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedin: "",
      portfolio: ""
    },
    educationData: {
      course: "",
      collage: "",
      university: "",
      year: "",
    },
    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skill: [],
    summary: ""
  })
  return (
    <>
      <div className="container-fluid">

        {isResumeAdded ?
          <div className="row">
            <div className="col-2"></div>
            <div className="col-8">
              <Preview userInput={userInput} isResumeAdded={isResumeAdded} resumeId={resumeId} setuserInput={setuserInput} />
              <div className="col-2"></div>
            </div>
          </div>

          :

          <div className="row">
            <div className="col-6 mt-5 p-4">
              <Steps setuserInput={setuserInput} userInput={userInput} setIsResumeAdded={setIsResumeAdded} setIsResumeId={setIsResumeId} />
            </div>
            <div className="col-6">
              <Preview userInput={userInput} setuserInput={setuserInput} />

            </div>
          </div>

        }
      </div>

    </>
  )
}

export default Form