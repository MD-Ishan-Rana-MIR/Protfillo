import React, { useEffect } from 'react';
import dataStoreApi from '../apiRequest/dataStoreApi';
import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const Skill = () => {
    const {skillData,totalSkillData,setSkillData} = dataStoreApi();
    useEffect(()=>{
        (async()=>{
            await setSkillData();
        }) ()
    },[])
    if(skillData===null){
        return <h3 className=' text-center text-black p-5 ' >Data lodding</h3>
    }else{
        return(
            <  >
                <div className="skillSection pb-5 pt-5 ">
                    <div className="container">
                        <div className="skillText">
                            <span className=' d-block text-center text-uppercase fw-bold fs-6 text-black-50 animated fadeInLeft ' >Skills</span>
                            <h1 className=' text-center fw-bolder mt-3 animated fadeInDown ' >My Skills</h1>
                            <p className=' d-block text-center fs-6 fw-bold animated fadeInRight mt-3 text-black-50 ' >Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                        </div>
                        <div className="row">
                            {
                                skillData ? 
                                    skillData.map((item,i)=>{
                                        return <div key={i} className=' col-md-4 col-6 mb-4 mt-4 ' >
                                            <div className="card rounded-3 ">
                                                <div className=" card-body p-5 ">
                                                    <p className=' fw-bold text-center text-uppercase animated fadeInLeft ' > { item["name"] } </p>
                                                    <CircularProgressbar  className=' mt-5 animated fadeInRight ' value={item["percentage"]} text={`${item["percentage"]}%`} />
                                                </div>
                                            </div>
                                        </div>
                                    })
                                : 
                                <span>
                                    Data lodding
                                </span>
                            }
                        </div>
                    </div>
                </div>
            </>
        )
    }
};

export default Skill;