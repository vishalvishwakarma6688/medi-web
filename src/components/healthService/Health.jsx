import List from "../List";
import "./Health.css";

const Health = () => {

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
            <div className="health-section">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <h2>Our Health
                                Service Steps</h2>
                        </div>
                        <div className="col-lg-6">
                            <div className="side-image-section">
                                <img className="img-fluid" src="https://html.themewant.com/mediweb/assets/images/portfolio/03.jpg" alt="patient" />
                            </div>
                        </div>
                        <div className="offset-lg-1 col-lg-5">
                            <List services={services} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Health