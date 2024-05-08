const baseUrl = "http://localhost:5050/api/v1";
import axios from "axios";



export const projectCreateApi = (postBody) =>{
    let url = `${baseUrl}/create`;
    return axios.post(url,postBody).then((res)=>{
        if(res.data["status"]==="success"){
            return true;
        }
        else{
            return false;
        }
    }).catch((err)=>{
        return false;
    })
    
};