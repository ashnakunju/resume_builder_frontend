import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import {deleteResumeAPI, getAllResumeAPI } from '../service/allAPI';

function History() {

   const [userInput, setUserInput] = useState({
          profesionalData :{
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

  const getAllResume = async()=>{
    const result = await getAllResumeAPI()
    console.log(result);
    setUserInput(result.data)
    
  }

  const deleteResume = async(id) =>{
    const result = await deleteResumeAPI(id)
    console.log(result);
    getAllResume()
    
  }

  useEffect(()=>{
    getAllResume()
  },[])

  return (
    <>
      <div>
      <h1 className='text-center mt-5'>Download Resume History</h1>
        <Link to={"/"} style={{marginTop: "-50px"}} className='float-end me-5'>Back</Link>
        <Box component="section" className='container-fluid'>
        
          <div className='row mt-5'>
          
          {userInput?.length > 0? 
           userInput?.map((item,index)=>(
             <div className='col-md-4' key={index}>
          
          <Paper elevation={3}  sx={{p:2, textAlign:'center', padding:"50px" }}>
          <div className='d-flex align-item-center justify-content-center'>
            {/* <h6>Review At : <br/> 07/10/2025, 7:22:27</h6> */}
            <h6>Resume No: {index+1}</h6>
            <button type='button' onClick={()=>deleteResume(item?.id)}  className='btn btn-danger ms-5'>X</button>
          </div>
          <div className='mt-3 p-3' >
      <Paper elevation={3}  sx={{p:2, textAlign:'center', padding:"50px" }}>
      <h2>{item?.profesionalData.name}</h2>
      <h4>{item?.profesionalData.jobTitle}</h4>
      <p><span>{item?.profesionalData.location}</span>| <span>{item?.profesionalData.email}</span> | <span>{item?.profesionalData.phone}</span></p>
      
      </Paper>
    </div>
      </Paper>

          </div>
           ))
           :
          <h1>no reume added</h1>
           }
          

          </div>
        </Box>
      </div>
    </>
  )
}

export default History










