import { CircularProgressbar } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
const Skill = () => {
    const html = 70
    const css = 70;
    const bootstrap = 70
    const mongoDb = 70
    const express = 70
    const nodeJs = 70
    const react = 70

    return (
        <div className='skill p-5 ' >
            <div className=' container' >
                <div className="text text-center text  ">
                    <p className='text-warning-emphasis fs-4 fw-medium pb-4 animated fadeInLeft '  >Skills</p>
                    <h1 className=' fs-1 fw-bold pb-3 animated fadeInRight ' >My Skills</h1>
                    <h6 className='text-warning fs-4 pb-4 animated fadeInLeft ' >Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</h6>
                </div>
                <div className="skillList mt-5 ">
                    <div className="row">
                        <div className="col-md-6 col-xl-4 col-sm-12 animated fadeInLeft ">
                            <div className="css">
                                <div className=' card rounded-5' >
                                    <div className=' card-body' >
                                        <p className=' fs-2 fw-bold text-center ' >HTML</p>
                                        <p className=' cssPercentance text-center fs-4 fw-bold ' > HTML : {html}%</p>
                                        <CircularProgressbar   className=' w-50  cssProgress ' value={html} text={`${html}%`} />
                                        <div className=" d-flex text-warning-emphasis fw-bold mt-3 pb-3 ">
                                            <div className='week' >
                                            <h3 className=' mx-2 text-warning-emphasis' >28%</h3>
                                            <p className='mx-2 text-secondary-emphasis ' >Last week </p>
                                            </div>
                                            <div className="month ">
                                                <h3  >60%</h3>
                                                <p className='text-secondary-emphasis' >Last month </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4 col-sm-12 animated fadeInRight ">
                            <div className="css">
                                <div className=' card rounded-5' >
                                    <div className=' card-body' >
                                        <p className=' fs-2 fw-bold text-center ' >CSS</p>
                                        <p className=' cssPercentance text-center fs-4 fw-bold ' > CSS : {css}%</p>
                                        <CircularProgressbar   className=' w-50  cssProgress ' value={css} text={`${css}%`} />
                                        <div className=" d-flex text-warning-emphasis fw-bold mt-3 pb-3 ">
                                            <div className='week' >
                                            <h3 className=' mx-2 text-warning-emphasis' >28%</h3>
                                            <p className='mx-2 text-secondary-emphasis ' >Last week </p>
                                            </div>
                                            <div className="month ">
                                                <h3  >60%</h3>
                                                <p className='text-secondary-emphasis' >Last month </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4 col-sm-12 animated fadeInLeft ">
                            <div className="css">
                                <div className=' card rounded-5' >
                                    <div className=' card-body' >
                                        <p className=' fs-2 fw-bold text-center ' >Bootstrap</p>
                                        <p className=' cssPercentance text-center fs-4 fw-bold ' > Bootstrap : {bootstrap}%</p>
                                        <CircularProgressbar   className=' w-50  cssProgress ' value={bootstrap} text={`${bootstrap}%`} />
                                        <div className=" d-flex text-warning-emphasis fw-bold mt-3 pb-3 ">
                                            <div className='week' >
                                            <h3 className=' mx-2 text-warning-emphasis' >28%</h3>
                                            <p className='mx-2 text-secondary-emphasis ' >Last week </p>
                                            </div>
                                            <div className="month ">
                                                <h3  >60%</h3>
                                                <p className='text-secondary-emphasis' >Last month </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4 col-sm-12 mt-5 animated fadeInLeft ">
                            <div className="css">
                                <div className=' card rounded-5' >
                                    <div className=' card-body' >
                                        <p className=' fs-2 fw-bold text-center ' >MongoDb</p>
                                        <p className=' cssPercentance text-center fs-4 fw-bold ' > MongoDb : {mongoDb}%</p>
                                        <CircularProgressbar   className=' w-50  cssProgress ' value={mongoDb} text={`${mongoDb}%`} />
                                        <div className=" d-flex text-warning-emphasis fw-bold mt-3 pb-3 ">
                                            <div className='week' >
                                            <h3 className=' mx-2 text-warning-emphasis' >28%</h3>
                                            <p className='mx-2 text-secondary-emphasis ' >Last week </p>
                                            </div>
                                            <div className="month ">
                                                <h3  >60%</h3>
                                                <p className='text-secondary-emphasis' >Last month </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4 col-sm-12 mt-5 animated fadeInRight ">
                            <div className="css">
                                <div className=' card rounded-5' >
                                    <div className=' card-body' >
                                        <p className=' fs-2 fw-bold text-center text-info ' >NodeJs</p>
                                        <p className=' cssPercentance text-center fs-4 fw-bold text-warning ' > NodeJS : {nodeJs}%</p>
                                        <CircularProgressbar   className=' w-50  cssProgress ' value={css} text={`${css}%`} />
                                        <div className=" d-flex text-warning-emphasis fw-bold mt-3 pb-3 ">
                                            <div className='week' >
                                            <h3 className=' mx-2 text-warning-emphasis' >28%</h3>
                                            <p className='mx-2 text-secondary-emphasis ' >Last week </p>
                                            </div>
                                            <div className="month ">
                                                <h3  >60%</h3>
                                                <p className='text-secondary-emphasis' >Last month </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4 col-sm-12 mt-5 animated fadeInRight ">
                            <div className="css">
                                <div className=' card rounded-5' >
                                    <div className=' card-body' >
                                        <p className=' fs-2 fw-bold text-center text-warning ' >ReactJS</p>
                                        <p className=' cssPercentance text-center fs-4 fw-bold text-danger-emphasis ' > ReactJS : {react}%</p>
                                        <CircularProgressbar   className=' w-50  cssProgress ' value={react} text={`${react}%`} />
                                        <div className=" d-flex text-warning-emphasis fw-bold mt-3 pb-3 ">
                                            <div className='week' >
                                            <h3 className=' mx-2 text-warning-emphasis' >28%</h3>
                                            <p className='mx-2 text-secondary-emphasis ' >Last week </p>
                                            </div>
                                            <div className="month ">
                                                <h3  >60%</h3>
                                                <p className='text-secondary-emphasis' >Last month </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skill;