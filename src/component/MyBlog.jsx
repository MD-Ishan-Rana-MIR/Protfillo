import img1 from "../assets/images/image_1.jpg";
import img2 from "../assets/images/image_2.jpg";
import img3 from "../assets/images/image_3.jpg";

const MyBlog = () => {
    return (
        <div className={"mt-5 pb-5"} >
            <div className={"blogSection container "}>
                <div className={"blogText"} >
                    <span className={"d-block text-center text-uppercase fw-bold fs-4 text-warning-emphasis pb-2 "} >Blog</span>
                    <h1 className={'text-center fs-1 fw-bolder '} >Our Blog</h1>
                    <p className={"d-block text-center fw-medium fs-3 text-black-50 "} >Far far away, behind the word mountains, far from the countries Vokalia and Consonantia</p>
                </div>
                <div className={"row"}>
                    <div className="col-md-4 col-sm-12 mt-5 ">
                        <img width={"75%"}  src={img1} alt={"...."} />
                        <span>July 03, 2020 Admin 3</span>
                        <h3>Why Lead Generation is Key for Business Growth</h3>
                        <p>
                            A small river named Duden flows by their place and supplies it with the necessary regelialia.
                        </p>
                    </div>
                    <div className="col-md-4 col-sm-12 mt-5  ">
                        <img width={"80%"} src={img2} alt={"...."}/>
                        <span>July 03, 2020 Admin 3</span>
                        <h3>Why Lead Generation is Key for Business Growth</h3>
                        <p>
                            A small river named Duden flows by their place and supplies it with the necessary
                            regelialia.
                        </p>
                    </div>
                    <div className="col-md-4 col-sm-12 mt-5  ">
                        <img width={"85%"} src={img3} alt={"...."}/>
                        <span>July 03, 2020 Admin 3</span>
                        <h3>Why Lead Generation is Key for Business Growth</h3>
                        <p>
                            A small river named Duden flows by their place and supplies it with the necessary
                            regelialia.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyBlog;