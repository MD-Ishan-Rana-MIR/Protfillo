import { useEffect } from "react";
import dataStoreApi from "../apiRequest/dataStoreApi";
import moment from "moment/moment.js";

const MyBlog = () => {
    const { blogData, setBlogData } = dataStoreApi();
    useEffect(()=>{
        (async()=>{
            await setBlogData();
        }) ()
    })
    if(blogData===null){
        return <h6 className=" d-block text-center text-warning-emphasis fw-medium fs-6 p-5" >Loddding data......</h6>
    }else{
        return(
            <div className="mt-5 pb-5">
            <div className="container">
                <div className="text-center mb-5">
                    <span className="text-uppercase fw-bold fs-4 text-warning-emphasis animated fadeInLeft ">Blog</span>
                    <h1 className="fs-1 fw-bolder">Our Blog</h1>
                    <p className="fw-medium fs-3 text-black-50">Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                </div>
                <div className="row">
                    {blogData ? 
                        blogData.map((item, i) => (
                            <div key={i} className="col-md-4 col-sm-6 col-12 mb-4 mt-4 ">
                                <img width={"100%"} src= {item["img"]} />
                                <p className=" text-warning-emphasis fw-bold fs-6 text-uppercase mt-3 " >
                                    {
                                        moment( item["createdAt"] ).format("MMMM Do YYYY, h:mm:ss a")
                                    }
                                </p>
                                <h4 className=" fw-light   " >
                                    {
                                        item["headline"]
                                    }
                                </h4>
                                <p className=" text-black-50 " >
                                    {
                                        item["des"]
                                    }
                                </p>
                            </div>
                        ))
                        : <span className=" d-block text-center text-black " >Lodding Data ..... </span>
                    }
                </div>
            </div>
        </div>
        )

    }
};

export default MyBlog;



