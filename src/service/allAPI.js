import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"

//add resume
export const addResumeAPI = async(reqBody)=> {
    return await commonAPI("POST",`${BASEURL}/all-resumes`, reqBody)
}

//get resume
export const getAResumeAPI = async(id)=> {
    return await commonAPI("GET",`${BASEURL}/all-resumes/${id}`, {})
}


//update reume 

export const updateAResumeAPI = async(id,reqBody)=> {
    return await commonAPI("PUT",`${BASEURL}/all-resumes/${id}`, reqBody)
}


//delete resume
export const deleteResumeAPI = async(id)=> {
    return await commonAPI("delete",`${BASEURL}/all-resumes/${id}`, {})
}

//get all resumes
export const getAllResumeAPI = async()=>{
    return await commonAPI("GET",`${BASEURL}/all-resumes`)
}