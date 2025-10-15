import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"

//1.add resume - steps compontent
export const addResumeAPI = async (reqBody) => {
    return await commonAPI("POST", `${BASEURL}/all-resume`, reqBody)
}

// get a resume
export const getAResumeAPI = async (id) => {
    return await commonAPI("GET", `${BASEURL}/all-resume/${id}`, ("")) //path parameter
}

//update resume

export const UpdateResumeAPI = async (id, reqBody) => {
    return await commonAPI("PUT", `${BASEURL}/all-resume/${id}`, reqBody)
}

// get all resume
export const getAllResumeAPI = async ()=>{
    return await commonAPI("GET",`${BASEURL}/all-resume`)
}

//delete
export const deleteAResumeAPI = async(id)=> {
    return await commonAPI("DELETE",`${BASEURL}/all-resume/${id}`)
}