import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import { deleteAResumeAPI, getAllResumeAPI } from '../service/allAPI';

function History() {
  const [userInput, setUserInput] = useState({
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

  const deleteResume = async(id)=>{
    const result = await deleteAResumeAPI(id)
    console.log(result);
    getAllResume()
  }

  const getAllResume = async () => {
    const result = await getAllResumeAPI()
    console.log(result);
    setUserInput(result?.data)
  }
  console.log(userInput);
  useEffect(() => {
    getAllResume()
  }, [])
  return (
    <>
      <div>
        <h1 className='text-center mt-5'>Downloaded Resume History</h1>
        <Link to={"/"} style={{ marginTop: "-50px" }} className='float-end me-5'>Back</Link>
        <Box component="section" className='container-fluid'>
          <div className='row mt-5'>
            {userInput?.length > 0 ?
              userInput?.map((item, index) => (
                <div className='col-md-4' key={index}>
                  <Paper elevation={3} sx={{ my: 5, p: 2, textAlign: "center" }}>
                    <div className='d-flex align-items-center justify-content-center'>
                      {/* <h6>Review At: <br /> 24/06/2025, 7:22:26 </h6> */}
                      <h6>Resume Number: {index + 1}</h6>
                      <button onClick={()=>deleteResume(item?.id)} type='button' className='btn btn-danger '>X</button>
                    </div>
                    <div className='shadow p-3 mt-3'>
                      <h2>{item?.profesionalData.name}</h2>
                      <h6>{item?.profesionalData.jobTitle}</h6>
                      <p><span>{item?.profesionalData.location}</span> | <span>{item?.profesionalData.email}</span> | <span>{item?.profesionalData.phone}</span></p>



                    </div>
                  </Paper>
                </div>
              ))
              :
              <h1>No Resumes Added</h1>
            }


          </div>
        </Box>
      </div>

    </>
  )
}

export default History