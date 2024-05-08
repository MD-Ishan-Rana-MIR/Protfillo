import axios from "axios";
import { create } from "zustand";
const baseUrl = "http://localhost:5050/api/v1";

const dataStoreApi = create((set)=>({
    blogData : null,
    setBlogData : ()=>{
        let url = `${baseUrl}/blog-list`;
        return axios.get(url).then((res)=>{
            if(res.data["status"]==="success"){
                set({blogData : res.data["data"]})
            }else{
                return false
            }
        }).catch((err)=>{
            console.log(err);
            return false;
        })
    },

    skillData : null,
    totalSkillData : null,
    setSkillData : () =>{
        let url = `${baseUrl}/skill-list`;
        return axios.get(url).then((res)=>{
            if(res.data["status"]==="success"){
                set({skillData:res.data["data"]});
                set({totalSkillData:res.data.data.length})
            }else{
                return false;
            }
        }).catch((err)=>{
            console.log(err)
            return false;
        })
    },

}));


export default dataStoreApi;
