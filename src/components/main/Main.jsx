import "./Main.css"
import first from "../../assets/01.svg"
import second from "../../assets/02.svg"
import third from "../../assets/03.svg"
import fourth from "../../assets/04.svg"
import fifth from "../../assets/05.svg"

const data = [
    {
        imgSrc: first,
        alt: "logo",
        title: "International Patients",
        description: "Visit International Website",
    },
    {
        imgSrc: second,
        alt: "logo",
        title: "Immigration",
        description: "Visit International Website",
    },
    {
        imgSrc: third,
        alt: "logo",
        title: "Health Checkup",
        description: "Check you health by online",
    },
    {
        imgSrc: fourth,
        alt: "logo",
        title: "Emergency Call",
        description: "Support for emergency",
    },
    {
        imgSrc: fifth,
        alt: "logo",
        title: "24/7 Support",
        description: "Health Care Open 24 hours",
    },
];


const Main = () => {
    return (
        <>
            <div className="main-banner-img">
                <div className="container">
                    <div className="row">
                        <div className="content text-center">
                            <h1>Schedule Your Appointment Online</h1>
                            <p>Get 20% discount on all In-Hospital appointments</p>
                            <div className="form-box">
                                <form action="#" className="form-group d-flex align-items-center justify-content-center gap-3">
                                    <div className="search-input">
                                        <input type="text" placeholder="Search for Doctors" />
                                        <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <div className="search-input">
                                        <input type="text" placeholder="Search for Doctors" />
                                    </div>
                                    <button className="btn btn-primary rounded-pill">Book an Appointment</button>
                                </form>
                            </div>
                            <div className="row justify-content-center small-boxes">
                                {data.map((item, index) => (
                                    <div className="col col-md-4 col-lg-auto box-elements w-auto" key={index}>
                                        <div className="boxes">
                                            <div className="icons">
                                                <img src={item.imgSrc} alt={item.alt} />
                                            </div>
                                                <p className="mb-0">{item.title}</p>
                                                <span>{item.description}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Main;