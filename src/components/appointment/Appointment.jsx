import "./Appointment.css";
import doctor from "../../assets/doctors.jpg"
import small_doctor from "../../assets/small-doctor.jpg"
import group from "../../assets/doctors-group.jpg"
import star from "../../assets/star.png"
import saving from "../../assets/saving.svg"
import heart_save from "../../assets/heart-save.svg"
import ambulance from "../../assets/ambulance.svg"
import phone from "../../assets/phone.svg"

const shortServices = [
    { icon: saving, title: "Primary Care" },
    { icon: heart_save, title: "Specialty Care" },
    { icon: ambulance, title: "Emergency Care: 24/7" },
];

const Appointment = () => {
    return (
        <>
            <div className="service-providing">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="four-section">
                                <div className="big-image">
                                    <img src={doctor} alt="Doctor" />
                                </div>
                                <div className="small-image">
                                    <div className="counter">
                                        <h2 className="text-white"><span>16+</span></h2>
                                        <span>Year Experience</span>
                                    </div>
                                    <img src={small_doctor} alt="" />
                                    <div className="stars mt-3">
                                        <img className="mb-2" src={star} alt="star" />
                                        <div className="stars-icons">
                                            <div className="single">
                                                <i className="fa-sharp fa-solid fa-star"></i>
                                            </div>
                                            <div className="single">
                                                <i className="fa-sharp fa-solid fa-star"></i>
                                            </div>
                                            <div className="single">
                                                <i className="fa-sharp fa-solid fa-star"></i>
                                            </div>
                                            <div className="single">
                                                <i className="fa-sharp fa-solid fa-star"></i>
                                            </div>
                                            <div className="single">
                                                <i className="fa-sharp fa-solid fa-star"></i>
                                            </div>
                                        </div>
                                        <span>TrustScore 4.8 | 2k</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="second-section" style={{ paddingLeft: "20px" }}>
                                <h2>Providing exceptional healthcare patient</h2>
                                <p>Striving to be a leading healthcare provider with a commitment to excellence, innovation, and a holistic approach to health.</p>
                                <div className="row">
                                    <div className="col-lg-6">
                                        {shortServices.map((service, index) => (
                                            <div className="short-services" key={index}>
                                                <div className="icons">
                                                    <img src={service.icon} alt={service.title} />
                                                </div>
                                                <p>{service.title}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="thumbnail">
                                            <img className="img-fluid" src={group} alt="" />
                                        </div>
                                    </div>
                                </div>
                                <div className="button-number">
                                    <button className="btn btn-primary rounded-pill">
                                        Book Appointment
                                    </button>
                                    <div className="phone">
                                        <div className="logo">
                                            <img src={phone} alt="" />
                                        </div>
                                        <div className="info">
                                            <span className="d-block">Emergency Call</span>
                                            <a className="text-decoration-none" href="#">+91 9325966889</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Appointment;