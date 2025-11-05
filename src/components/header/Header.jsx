import { useState } from "react";
import Logo from "../../assets/logo.svg"
import Arrow from "../../assets/arrow--up-right.svg"
import "./Header.css"

const Header = () => {

    const [isSidebarVisible, setIsSidebarVisible] = useState(false);
    const toggleSidebar = () => {
        setIsSidebarVisible(!isSidebarVisible);
    };

    return (
        <>
            <header>
                <div className="top-area">
                    <div className="container">
                        <div className="header-nav">
                            <div className="logo">
                                <a href="#">
                                    <img src={Logo} alt="Company Logo" />
                                </a>
                            </div>
                            <div className="right-nav">
                                <div className="same-class address">
                                    <i className="fa-solid fa-location-dot"></i>
                                    <span>2702 Memory Lane, <br />
                                        Chicago, IL 60605</span>
                                </div>
                                <div className="same-class time">
                                    <i className="fa-regular fa-clock"></i>
                                    <span>
                                        Monday - Friday <br />
                                        08:00 - 20:00</span>
                                </div>
                                <div className="same-class contact">
                                    <i className="fa-solid fa-phone"></i>
                                    <span>Emergency Line: <br />
                                        1-800-100-900</span>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="sub-nav-down">
                                <div className="links">
                                    <ul className="style-none main-ul list-unstyled mb-0">
                                        <li className="has-dropdown hover-effect">
                                            <a href="Home" className="text-decoration-none">Home</a>
                                            <ul className="list-unstyled submenu">
                                                <li className="hidden-menu"><a className="text-decoration-none" href="index.html">Hospital Home</a></li>
                                                <li className="hidden-menu"><a className="text-decoration-none" href="index-two.html">Medical Consulting</a></li>
                                                <li className="hidden-menu"><a className="text-decoration-none" href="index-three.html">Medical Center</a></li>
                                                <li className="hidden-menu"><a href="index-four.html" className="active text-decoration-none">Online Doctor</a></li>
                                                <li className="hidden-menu"><a className="text-decoration-none" href="index-five.html">Dental Care</a></li>
                                                <li className="hidden-menu"><a className="text-decoration-none" href="index-six.html">Health Care</a></li>
                                                <li className="hidden-menu"><a className="text-decoration-none" href="index-seven.html">Gynecology</a></li>
                                            </ul>
                                        </li>
                                        <li>
                                            <a className="text-decoration-none" href="#">Pages</a>
                                        </li>
                                        <li>
                                            <a className="text-decoration-none" href="#">Service</a>
                                        </li>
                                        <li>
                                            <a className="text-decoration-none" href="#">Our Doctors</a>
                                        </li>
                                        <li>
                                            <a className="text-decoration-none" href="#">Blog</a>
                                        </li>
                                        <li>
                                            <a className="text-decoration-none" href="#">Contact</a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="input-button">
                                    <div className="input-parent">
                                        <input type="text" placeholder="search..." />
                                        <i className="fa-solid fa-magnifying-glass"></i>
                                    </div>
                                    <button className="btn rounded-pill border border-1 arrow-btn">Appointment <img src={Arrow} alt="arrow" /></button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="hamburger" onClick={toggleSidebar}>
                    <svg width="20" height="16" viewBox="0 0 20 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect y="14" width="20" height="2" fill="#1F1F25"></rect>
                        <rect y="7" width="20" height="2" fill="#1F1F25"></rect>
                        <rect width="20" height="2" fill="#1F1F25"></rect>
                    </svg>
                </div>
                <div className="sidebar-content" style={{
            transform: isSidebarVisible ? "translateX(0)" : "translateX(120%)",
            transition: "transform 0.5s ease-in-out",
          }}>
                    <div className="content pt-5 ps-4">
                        <ul className="list-unstyled pt-5">
                            <li className="py-2">
                                <a className="text-decoration-none text-black" href="#">Home</a>
                            </li>
                            <li className="py-2">
                                <a className="text-decoration-none text-black" href="#">About</a>
                            </li>
                            <li className="py-2">
                                <a className="text-decoration-none text-black" href="#">Contact</a>
                            </li>
                            <li className="py-2">
                                <a className="text-decoration-none text-black" href="#">Services</a>
                            </li>
                            <li className="py-2">
                                <a className="text-decoration-none text-black" href="#">Call</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
        </>
    )
}


export default Header;

