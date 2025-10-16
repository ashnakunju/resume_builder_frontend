import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FiEdit } from "react-icons/fi";

import Swal from 'sweetalert2'
import TextField from '@mui/material/TextField';
import { getAResumeAPI } from '../service/allAPI';
import { updateAResumeAPI} from '../service/allAPI';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY:'auto',
  maxHeight: "90vh"


};



function Edit({resumeId, setUserInput}) {
  const [inputSkill,setInputSkill] =useState("")
  const [open, setOpen] = React.useState(false);
  const [edituserInput, setedituserInput] = useState({
        
        profesionalData :{
          id:"",
          name :"",
          jobTitle : "",
          location : "",
          email : "",
          phone : "",
          github : "",
          linkedin : "",
          portfolio : "",
  
        },
        educationData :{
          course : "",
          college : "",
          university : "",
          year : ""
        },
        experience : {
          jobRole : "",
          company : "",
          jobLocation : "",
          duration : ""
        },
        skill : [],
        summary : ""
      })

  const handleOpen = () => {
    setOpen(true);
    getEditResume(resumeId)
  }
  const handleClose = () => setOpen(false);

  console.log(resumeId);

  const getEditResume = async(resumeId)=>{
    try {
      const result = await getAResumeAPI(resumeId)
      console.log(result);
      setedituserInput(result.data)
      
    } catch (error) {
      console.log(error);
      
    }
  }
  console.log(edituserInput);



  
  const addSkill = (inputSkill) => {
    console.log("user input skill" +inputSkill);
    if(inputSkill){
      if(edituserInput.skill.includes(inputSkill)){
        alert("Given skill already Exisiting.. Add another")
      }else{
        setedituserInput({...edituserInput, skill: [...edituserInput.skill,inputSkill]})
      }
    }
  }


  const removeSkill = (skill)=>{
    console.log(skill);
    setedituserInput({...edituserInput, skill: edituserInput.skill.filter(item => item!=skill)})
    
  }
  

  const updateResume= async ()=>{
    if(resumeId && edituserInput){
    const result= await updateAResumeAPI(resumeId, edituserInput)
    console.log(result);
    setUserInput(result.data)
    
   setOpen(false);

    Swal.fire({
      title: "Good job!",
      text: "updated successfully!",
      icon: "success"
    });
  }

  else{
       
        Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "error! update failed!",
    
  });
      }
  }

  

  const SkillSuggestionArray = ['HTML', 'CSS', 'Javascript', 'NODE.JS', 'MONGODB', 'REACT'  ]



  return (
    <div>
        {/* <Button onClick={'handleOpen'} className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaRegEdit/> </Button> */}
        <button onClick={handleOpen} className='btn btn-primary align-item-center d-flex justify-content-center btn-lg'><FiEdit /></button>

        <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit your Resume
          </Typography>
          <div id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
                            <h1>Personal Details</h1>
                            <div className='d-flex row p-3'>
                            <TextField value={edituserInput.profesionalData.name} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,name:e.target.value}})} id='name' label="Full Name" variant='standard'/>
                            <TextField value={edituserInput.profesionalData.jobTitle} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,jobTitle:e.target.value}})}  id='job-title' label="Job Title" variant='standard'/>
                            <TextField value={edituserInput.profesionalData.location} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,location:e.target.value}})}  id='location' label="Location" variant='standard'/>

                            </div>
                        </div>


              <div>
                              <h1>Personal Details</h1>
                              <div className='d-flex row p-3'>
                              <TextField value={edituserInput.profesionalData.email} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,email:e.target.value}})} id='email' label="Email" variant='standard'/>
                              <TextField value={edituserInput.profesionalData.phone} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,phone:e.target.value}})} id='phno' label="Phone Number" variant='standard'/>
                              <TextField value={edituserInput.profesionalData.github} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,github:e.target.value}})} id='github' label="GitHub Profile Link" variant='standard'/>
                              <TextField value={edituserInput.profesionalData.linkedin} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,linkedin:e.target.value}})} id='linkedin' label="LinkedIn Profile Link" variant='standard'/>
                              <TextField value={edituserInput.profesionalData.portfolio} onChange={(e)=>setedituserInput({...edituserInput,profesionalData:{...edituserInput.profesionalData,portfolio:e.target.value}})} id='portfolio' label="Portfolio Profile Link " variant='standard'/>
              
                              </div>
                          </div>

                <div>
                                <h1>Education Details</h1>
                                <div className='d-flex row p-3'>
                                <TextField value={edituserInput.educationData.course} onChange={(e)=>setedituserInput({...edituserInput,educationData:{...edituserInput.educationData,course:e.target.value}})} id='course-name' label="course Name" variant='standard'/>
                                <TextField value={edituserInput.educationData.college} onChange={(e)=>setedituserInput({...edituserInput,educationData:{...edituserInput.educationData,college:e.target.value}})} id='college-name' label="College Name " variant='standard'/>
                                <TextField value={edituserInput.educationData.university} onChange={(e)=>setedituserInput({...edituserInput,educationData:{...edituserInput.educationData,university:e.target.value}})} id='university' label="University" variant='standard'/>
                                <TextField value={edituserInput.educationData.year} onChange={(e)=>setedituserInput({...edituserInput,educationData:{...edituserInput.educationData,year:e.target.value}})} id='y-of-passout' label="Year of Passout" variant='standard'/>

                                </div>
                            </div>


                <div>
                                <h1>Professional Details</h1>
                                <div className='d-flex row p-3'>
                                <TextField value={edituserInput.experience.jobRole} onChange={(e)=>setedituserInput({...edituserInput,experience:{...edituserInput.experience,jobRole:e.target.value}})} id='jorIn' label="Job or Internship" variant='standard'/>
                                <TextField value={edituserInput.experience.company} onChange={(e)=>setedituserInput({...edituserInput,experience:{...edituserInput.experience,company:e.target.value}})} id='company-name' label="Company Name" variant='standard'/>
                                <TextField value={edituserInput.experience.jobLocation} onChange={(e)=>setedituserInput({...edituserInput,experience:{...edituserInput.experience,jobLocation:e.target.value}})} id='company-location' label="Location" variant='standard'/>
                                <TextField value={edituserInput.experience.duration} onChange={(e)=>setedituserInput({...edituserInput,experience:{...edituserInput.experience,duration:e.target.value}})} id='duration' label="Duration" variant='standard'/>
                               </div>
                            </div>
                          
                   <div>
                <h1>Skills</h1>
                <div className='d-flex align-item-center justify-content-between'>
                <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)} id='skill' label="Add Skill" variant='standard'/>
                <Button onClick={() => addSkill(inputSkill)} variant='outlined'>Add</Button>
                </div>
                <div className='mt-3'>
                    <h4>Suggestions :</h4>
                    <div className='d-flex flex-wrap gap-4 mt-3'>
                        {
                            SkillSuggestionArray.map((useSkill) =>(
                                <Button onClick={() => addSkill(useSkill)} key={useSkill} variant='outlined'>{useSkill}</Button>
                            ))
                        }
                    </div>
                </div>

                <div>
                    
                    <h4>Added Skills</h4>
                    {
                      edituserInput.skill.map((item) =>(
                        <span key={item} className='btn btn-primary me-3'>{item}<button className='text-light btn' onClick={()=> removeSkill(item)}>X</button></span>
                      ))
                      
                    }
                </div>
            </div>




            <div>
                            <h1>Professional Summary</h1>
                            <div className='d-flex row p-3'>
                            <TextField value={edituserInput.summary} onChange={e=>setedituserInput({...edituserInput, summary:e.target.value})} multiline rows={5} id='summary' label="Write a short note about Yourself" variant='standard'/>
                                           </div>
                        </div>

              <div className='d-flex justify-content-end gap-4'>
                <Button variant='outlined'>Clear</Button>
                <Button onClick={updateResume} variant='outlined'>Update</Button>
              </div>

                
          </div>
        </Box>
      </Modal>
        
      
    </div>
  )
}

export default Edit