import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];


function Steps({ setuserInput, userInput, setIsResumeAdded, setIsResumeId }) {

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());
    const [inputSkill, setInputSkill] = useState("")

    console.log(userInput);


    const skillsSuggestionArray = ["HTML", "CSS", "JAVASCRIPT", "REACT", "MONGODB"]

    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };

    const addSkill = (inputSkill) => {
        console.log("user input skill: " + inputSkill);
        if (inputSkill) {
            if (userInput.skill.includes(inputSkill)) {
                alert("already skill existing....")
            } else {
                setuserInput({ ...userInput, skill: [...userInput.skill, inputSkill] })
            }
        }
    }

    const removeSkill = (skill) => {
        console.log(skill);
        setuserInput({ ...userInput, skill: userInput.skill.filter(item => item != skill) })
    }

    const renderStepArrayContent = (stepCount) => {
        switch (stepCount) {
            case 0: return (
                <div>
                    <h1>Personal Details</h1>
                    <div className='row p-3'>
                        <TextField value={userInput.profesionalData.name} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, name: e.target.value } })} id="full-name" label="Full Name" variant="standard" />
                        <TextField value={userInput.profesionalData.jobTitle} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, jobTitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" />
                        <TextField value={userInput.profesionalData.location} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, location: e.target.value } })} id="location" label="Location" variant="standard" />
                    </div>
                </div>
            )

            case 1: return (
                <div>
                    <h1>Contact Details</h1>
                    <div className='row p-3'>
                        <TextField value={userInput.profesionalData.email} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, email: e.target.value } })} id="email" label=" email" variant="standard" />
                        <TextField value={userInput.profesionalData.phone} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, phone: e.target.value } })} id="phone-number" label="Phone number Title" variant="standard" />
                        <TextField value={userInput.profesionalData.github} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, github: e.target.value } })} id="github" label="github" variant="standard" />
                        <TextField value={userInput.profesionalData.linkedin} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, linkedin: e.target.value } })} id="linkedin" label=" linkdelon" variant="standard" />
                        <TextField value={userInput.profesionalData.portfolio} onChange={(e) => setuserInput({ ...userInput, profesionalData: { ...userInput.profesionalData, portfolio: e.target.value } })} id="portfolio" label="portfoliio" variant="standard" />
                    </div>
                </div>
            )

            case 2: return (
                <div>
                    <h1>Education Details</h1>
                    <div className='row p-3'>
                        <TextField value={userInput.educationData.course} onChange={(e) => setuserInput({ ...userInput, educationData: { ...userInput.educationData, course: e.target.value } })} id="cousrse-name" label="Course Name" variant="standard" />
                        <TextField value={userInput.educationData.collage} onChange={(e) => setuserInput({ ...userInput, educationData: { ...userInput.educationData, collage: e.target.value } })} id="collage-name" label="Collage name" variant="standard" />
                        <TextField value={userInput.educationData.university} onChange={(e) => setuserInput({ ...userInput, educationData: { ...userInput.educationData, university: e.target.value } })} id="university" label="University" variant="standard" />
                        <TextField value={userInput.educationData.year} onChange={(e) => setuserInput({ ...userInput, educationData: { ...userInput.educationData, year: e.target.value } })} id="passout" label="Year of Passout" variant="standard" />
                    </div>
                </div>
            )

            case 3: return (
                <div>
                    <h1>Professional Details</h1>
                    <div className='row p-3'>
                        <TextField value={userInput.experience.jobRole} onChange={(e) => setuserInput({ ...userInput, experience: { ...userInput.experience, jobRole: e.target.value } })} id="job-internship" label="Job or Internship" variant="standard" />
                        <TextField value={userInput.experience.company} onChange={(e) => setuserInput({ ...userInput, experience: { ...userInput.experience, company: e.target.value } })} id="company-name" label="Company Name" variant="standard" />
                        <TextField value={userInput.experience.jobLocation} onChange={(e) => setuserInput({ ...userInput, experience: { ...userInput.experience, jobLocation: e.target.value } })} id="location" label="Location" variant="standard" />
                        <TextField value={userInput.experience.duration} onChange={(e) => setuserInput({ ...userInput, experience: { ...userInput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />
                    </div>
                </div>
            )
            case 4: return (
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
                                userInput.skill.map((item) => (
                                    <span key={item} className='btn btn-primary me-3'> {item} <button onClick={() => removeSkill(item)} className='text-light btn'>X</button> </span>
                                ))
                            }
                        </div>
                    </div>
                </div>
            )

            case 5: return (
                <div>
                    <h1>Professional Summary</h1>
                    <div className='row p-3'>
                        <TextField value={userInput.summary} onChange={(e) => setuserInput({ ...userInput, summary: e.target.value })} multiline rows={5} id="summary" label="Write a short summary of yourself" variant="standard" />

                    </div>
                </div>
            )


        }
    }

    const handleAddResume = async () => {
        const { name, jobTitle, location, email, phone, github, linkedin, portfolio } = userInput.profesionalData
        const { course, collage, university, year } = userInput.educationData
        const { jobRole, company, jobLocation, duration } = userInput.experience
        const summary = userInput
        if (name && jobTitle && location ) {
            const result = await addResumeAPI(userInput)
            console.log(result);
            setIsResumeId(result.data.id)
            setIsResumeAdded(true)
            Swal.fire({
                title: "Good job!",
                text: "Resume Added Successfully",
                icon: "success"
            });
        } else {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Resume Added Failed!",
            });

        }
    }


    return (
        <>
            <Box sx={{ width: '100%' }}>
                <Stepper activeStep={activeStep}>
                    {steps.map((label, index) => {
                        const stepProps = {};
                        const labelProps = {};
                        if (isStepOptional(index)) {
                            labelProps.optional = (
                                <Typography variant="caption">Optional</Typography>
                            );
                        }
                        if (isStepSkipped(index)) {
                            stepProps.completed = false;
                        }
                        return (
                            <Step key={label} {...stepProps}>
                                <StepLabel {...labelProps}>{label}</StepLabel>
                            </Step>
                        );
                    })}
                </Stepper>
                {activeStep === steps.length ? (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            All steps completed - you&apos;re finished
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleReset}>Reset</Button>
                            <Button variant='contained' className='m-5' onClick={handleAddResume}>Add Resume</Button>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                        {renderStepArrayContent(activeStep)}

                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            {isStepOptional(activeStep) && (
                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                    Skip
                                </Button>
                            )}
                            <Button onClick={handleNext}>
                                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                            </Button>
                        </Box>
                    </React.Fragment>
                )}
            </Box>
        </>
    )
}

export default Steps