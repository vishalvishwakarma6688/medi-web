import Copyright from "../../../Copyright";
import "./Footer.css"

const Footer = () => {
    return (
        <>
            <footer className="footer">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="heading-footer">
                                <div className="logo">
                                    <img src="https://html.themewant.com/mediweb/assets/images/logo/logo-2.svg" alt="Logo" />
                                </div>
                                <div className="subscribe-area">
                                    <input type="text" placeholder="Enter your mail" />
                                    <button className="rts-btn btn-primary">Subscribe</button>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-12">
                            <div className="footer-links">
                                <div className="single">
                                    <h6 className="title">Contact</h6>
                                    <div className="body">
                                        <p className="location">Canada, 245 14h Street Office 42 Calgary, de 52473</p>
                                        <a href="#">info@email.com</a>
                                        <a href="#">+1 554 558 748</a>
                                    </div>
                                </div>
                                <div className="single">
                                    <h6 className="title">Company</h6>
                                    <div className="body">
                                        <ul className="">
                                            <li>
                                                <a href="#">Company</a>
                                            </li>
                                            <li>
                                                <a href="#">About</a>
                                            </li>
                                            <li>
                                                <a href="#">Appointment</a>
                                            </li>
                                            <li>
                                                <a href="#">Contact</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="single">
                                    <h6 className="title">Our Services</h6>
                                    <div className="body">
                                        <ul className="">
                                            <li>
                                                <a href="#">Orthopaedic</a>
                                            </li>
                                            <li>
                                                <a href="#">Neurology</a>
                                            </li>
                                            <li>
                                                <a href="#">Psychiatry</a>
                                            </li>
                                            <li>
                                                <a href="#">Cardiology</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="single">
                                    <h6 className="title">Working Time</h6>
                                    <div className="body">
                                        <p className="location">Mon - Fri: 9.00am - 5.00pm</p>
                                        <p className="location">Saturday: 10.00am - 6.00pm</p>
                                        <p className="location">Sunday Closed</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
                <Copyright/>
        </>
    )
}


export default Footer;