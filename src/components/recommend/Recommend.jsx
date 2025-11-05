import List from "../List";
import "./Recommend.css"

const Recommend = () => {
    const services = [
        {
            title: "Patient-Centered Care",
            description: "Emphasize your commitment to patient well-being",
            icon: "https://html.themewant.com/mediweb/assets/images/service/icon/01.svg",
        },
        {
            title: "Emergency Support",
            description: "Emphasize your commitment to patient well-being",
            icon: "https://html.themewant.com/mediweb/assets/images/service/icon/02.svg",
        },
        {
            title: "Expertise and Experience",
            description: "Emphasize your commitment to patient well-being",
            icon: "https://html.themewant.com/mediweb/assets/images/service/icon/03.svg",
        },
        {
            title: "24/7 hour Emergency Call",
            description: "Emphasize your commitment to patient well-being",
            icon: "https://html.themewant.com/mediweb/assets/images/service/icon/04.svg",
        },
    ];

    return (
        <>
            <div className="recommend-section">
                <div className="container">
                    <div className="row align-items-end justify-content-center">
                        <div className="col-xl-5">
                            <div className="recommend-heading">
                                <span className="why">Why Choose Us</span>
                                <h2>Why Our Patients Recommend Us</h2>
                                <p>We are dedicated to providing exceptional medical care.</p>
                            </div>
                            <List services={services} />
                        </div>
                        <div className="col-xl-6 pb-3">
                            <div className="side-doctor-image" style={{position:"relative"}}>
                                <div className="bg-image">
                                    <img className="img-fluid" src="https://html.themewant.com/mediweb/assets/images/feature/02.webp" alt="" />
                                </div>
                                <div className="bg-doctor">
                                    <img className="img-fluid" src="https://html.themewant.com/mediweb/assets/images/feature/01.webp" alt="" />
                                </div>
                                <div className="inner-content">
                                    <div className="top">
                                        <h3>Hello!
                                        </h3>
                                        <div className="time-schedule">
                                            <img src="https://html.themewant.com/mediweb/assets/images/feature/03.svg" alt="Image" />
                                            <span>24/7</span>
                                        </div>
                                    </div>
                                    <div className="call">
                                        <img src="https://html.themewant.com/mediweb/assets/images/feature/04.svg" alt="call" />
                                        <span>1-800-100-900</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Recommend;
