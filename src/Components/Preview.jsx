import React from 'react'
import Stack from '@mui/material/Stack';
import { FaEdit } from "react-icons/fa";
import { FaDownload } from "react-icons/fa6";
import { FaHistory } from "react-icons/fa";
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function Preview({ userInput, isResumeAdded, resumeId ,setuserInput}) {
  console.log(userInput);

  const downloadPDF = async ()=>{
    const input = document.getElementById("result") //to get the id
    const canvas = await html2canvas(input, {scale:2}) //convert the selected html take a ss
    const imgData = canvas.toDataURL("img/png")//convert canvas into image url

    //pdf
    const pdf = new jsPDF("P","mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height* pdfWidth)/canvas.width
    pdf.addImage(imgData,"png",0,0,pdfWidth,pdfHeight)
    pdf.save("resume.pdf")
  }

  return (
    <>
      <Stack direction={"row"} sx={{ display: "flex", justifyContent: "end", padding: "50px", gap: "10px" }}>
        {isResumeAdded &&
          <>
            {/* edit */}
            <p> <Edit resumeId={resumeId} setuserInput={setuserInput} /> </p>
            {/* download */}
            <p><button onClick={downloadPDF} className='btn btn-primary'><FaDownload /></button></p>
          </>
        }
        {/* history */}
        <p><Link href={"/history"}><button className='btn btn-primary'><FaHistory /></button></Link></p>
        <Link href={"/"}><p className='btn text-primary'>BACK</p></Link>
      </Stack>
      <div id='result'>
      <Box sx={{ textAlign: "center" }}>
        <Paper elevation={3} sx={{ p: 5, textAlign: "center", padding: "50px" }}>
          <h2>{userInput.profesionalData.name}</h2>
          <h6>{userInput.profesionalData.jobTitle}</h6>
          <p><span>{userInput.profesionalData.location}</span> | <span>{userInput.profesionalData.email}</span> | <span>{userInput.profesionalData.phone}</span></p>
          <div className='d-flex gap-3 justify-content-center'>
            <Link href={userInput.profesionalData.github}>GITHUB</Link> |
            <Link href={userInput.profesionalData.linkedin}>LINKEDIN</Link> |
            <Link href={userInput.profesionalData.portfolio}>PORTFOLIO</Link>
          </div>

          <Divider sx={{ marginTop: "20px" }}>Summary</Divider>
          <p style={{ textAlign: "justify" }}>{userInput.summary}</p>
          <Divider sx={{ marginTop: "20px" }}>Education</Divider>
          <h4>{userInput.educationData.course}</h4>
          <p>{userInput.educationData.collage} | {userInput.educationData.university} | {userInput.educationData.year}</p>
          <Divider sx={{ marginTop: "20px" }}>Professional Experience</Divider>
          <h4>{userInput.experience.jobRole}</h4>
          <p>{userInput.experience.company} | {userInput.experience.jobLocation} | {userInput.experience.duration}</p>
          <Divider sx={{ marginTop: "20px" }}>Skills</Divider>
          <div className='d-flex flex-wrap gap-3'>
            {userInput.skill.map((item) => (
              <Button key={item} variant='outlined'>{item}</Button>
            ))}

          </div>
        </Paper>
      </Box>
      </div>
    </>
  )
}

export default Preview