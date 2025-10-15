import React, { useEffect, useState } from 'react'
import { FaEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { getAResumeAPI, UpdateResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 800,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    overflow: "auto",
    maxHeight: "90vh"

};

function Edit({ resumeId, setuserInput }) {

    const [editUserInput, setEditUserInput] = useState({
        id: "",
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
    const [inputSkill, setInputSkill] = useState("")

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => {
        setOpen(true);
        getAResume()

    }

    const addSkill = (inputSkill) => {
        console.log("user input skill: " + inputSkill);
        if (inputSkill) {
            if (userInput.skill.includes(inputSkill)) {
                alert("already skill existing....")
            } else {
                setEditUserInput({ ...editUserInput, skill: [...editUserInput.skill, inputSkill] })
            }
        }
    }
    const handleClose = () => setOpen(false);

    console.log(resumeId);

    const getAResume = async () => {
        const result = await getAResumeAPI(resumeId)
        console.log(result);
        setEditUserInput(result.data)
    }

    const UpdateResume = async () => {

        try {
            const result = await UpdateResumeAPI(resumeId, editUserInput)
            console.log(result);

            if (result.status === 200) {
                setuserInput(result.data)
                Swal.fire({
                    title: "Success",
                    text: "Resume updated",
                    icon: "success",
                    confirmButtonText: 'Back'
                });
                handleClose();
            } else{
                Swal.fire({
                    title: "Error",
                    text: "Error Updatiing Resume",
                    icon: "Error",
                    confirmButtonText: 'Back'
                });

            }
        } catch(err) {
            console.error(err);
             Swal.fire({
                    title: "Success",
                    text: "Resume updated",
                    icon: "success",
                    confirmButtonText: 'Back'
                });
        }
    }

    console.log(editUserInput);


    const skillsSuggestionArray = ["HTML", "CSS", "JAVASCRIPT", "REACT", "MONGODB"]

    return (
        <>
            <button onClick={handleOpen} className='btn btn-primary'><FaEdit /></button>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Edit Your Resume
                    </Typography>
                    <div id="modal-modal-description" sx={{ mt: 2 }}>

                        <div>
                            <h1>Personal Details</h1>
                            <div className='row p-3'>
                                <TextField value={editUserInput.profesionalData.name} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, name: e.target.value } })} id="full-name" label="Full Name" variant="standard" />
                                <TextField value={editUserInput.profesionalData.jobTitle} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, jobTitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" />
                                <TextField value={editUserInput.profesionalData.location} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, location: e.target.value } })} id="location" label="Location" variant="standard" />
                            </div>
                        </div>

                        <div>
                            <h1>Contact Details</h1>
                            <div className='row p-3'>
                                <TextField value={editUserInput.profesionalData.email} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, email: e.target.value } })} id="email" label=" email" variant="standard" />
                                <TextField value={editUserInput.profesionalData.phone} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, phone: e.target.value } })} id="phone-number" label="Phone number Title" variant="standard" />
                                <TextField value={editUserInput.profesionalData.github} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, github: e.target.value } })} id="github" label="github" variant="standard" />
                                <TextField value={editUserInput.profesionalData.linkedin} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, linkedin: e.target.value } })} id="linkedin" label=" linkdelon" variant="standard" />
                                <TextField value={editUserInput.profesionalData.portfolio} onChange={(e) => setEditUserInput({ ...editUserInput, profesionalData: { ...editUserInput.profesionalData, portfolio: e.target.value } })} id="portfolio" label="portfoliio" variant="standard" />
                            </div>
                        </div>

                        <div>
                            <h1>Education Details</h1>
                            <div className='row p-3'>
                                <TextField value={editUserInput.educationData.course} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, course: e.target.value } })} id="cousrse-name" label="Course Name" variant="standard" />
                                <TextField value={editUserInput.educationData.collage} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, collage: e.target.value } })} id="collage-name" label="Collage name" variant="standard" />
                                <TextField value={editUserInput.educationData.university} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, university: e.target.value } })} id="university" label="University" variant="standard" />
                                <TextField value={editUserInput.educationData.year} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, year: e.target.value } })} id="passout" label="Year of Passout" variant="standard" />
                            </div>
                        </div>

                        <div>
                            <h1>Professional Details</h1>
                            <div className='row p-3'>
                                <TextField value={editUserInput.experience.jobRole} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, jobRole: e.target.value } })} id="job-internship" label="Job or Internship" variant="standard" />
                                <TextField value={editUserInput.experience.company} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, company: e.target.value } })} id="company-name" label="Company Name" variant="standard" />
                                <TextField value={editUserInput.experience.jobLocation} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, jobLocation: e.target.value } })} id="location" label="Location" variant="standard" />
                                <TextField value={editUserInput.experience.duration} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />
                            </div>
                        </div>

                        <div>
                            <h1>Skills</h1>
                            <div className='row p-3'>
                                <div className='d-flex align-items-center justify-content-between'>
                                    <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)} sx={{ widith: "550px", }} id="summary" label="Enter skills" variant="standard" />
                                    <Button onClick={() => addSkill(inputSkill)} variant='outlined'>ADD</Button>
                                </div>
                                <div className='mt-4'>
                                    <h4>Suggestions</h4>
                                    <div className='d-flex flex-wrap gap-2 mt-3'>
                                        {skillsSuggestionArray.map((userSkill) =>
                                            <Button onClick={() => addSkill(userSkill)} key={userSkill} variant='contained'>{userSkill}</Button>
                                        )}
                                    </div>
                                </div>
                                <div className='mt-3'>
                                    <h4>Added Skills</h4>
                                    {
                                        editUserInput.skill.map((item) => (
                                            <span key={item} className='btn btn-primary me-3'> {item} <button onClick={() => removeSkill(item)} className='text-light btn'>X</button> </span>
                                        ))
                                    }
                                </div>
                            </div>
                        </div>

                        <div>
                            <h1>Professional Summary</h1>
                            <div className='row p-3'>
                                <TextField value={editUserInput.summary} onChange={(e) => setEditUserInput({ ...editUserInput, summary: e.target.value })} multiline rows={5} id="summary" label="Write a short summary of yourself" variant="standard" />

                            </div>
                        </div>

                        <div className='d-flex gap-3 me-2'>
                            <Button variant='contained'>Cancel</Button>
                            <Button onClick={UpdateResume} type='button' variant='outlined'>Update</Button>
                        </div>
                    </div>
                </Box>
            </Modal>
        </>
    )
}

export default Edit