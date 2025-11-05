import Slider from 'react-slick';
import "./Branch.css"
import BranchCard from './BranchCard';

const Branch = () => {
    const settings = {
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        dots: true,
        arrows: true,
        centerMode: false,
        autoplaySpeed: 1000,
        responsive: [
            {
                breakpoint: 1024, // for tablets
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 768, // for smaller screens
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };

    const branches = [
        {
            image: "https://html.themewant.com/mediweb/assets/images/branch/04.jpg",
            title: "Hopwell General Hospital",
            address: "123 Main Street <br /> Hopewell, CA 90210",
            reviews: { count: "2k", stars: 4 },
        },
        {
            image: "https://html.themewant.com/mediweb/assets/images/branch/01.jpg",
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card content.",
            buttonText: "Go somewhere",
        },
        {
            image: "https://html.themewant.com/mediweb/assets/images/branch/02.jpg",
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card content.",
            buttonText: "Go somewhere",
        },
        {
            image: "https://html.themewant.com/mediweb/assets/images/branch/04.jpg",
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card content.",
            buttonText: "Go somewhere",
        },
        {
            image: "https://html.themewant.com/mediweb/assets/images/branch/03.jpg",
            title: "Card title",
            text: "Some quick example text to build on the card title and make up the bulk of the card content.",
            buttonText: "Go somewhere",
        },
    ];

    return (
        <div className="branches">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="branch-header">
                            <div className="side">
                                <span className='title-branch'>Hospital Branch</span>
                                <h2>Our Hospital Branch</h2>
                            </div>
                            <div className="second-side">
                                <ul>
                                    <li>
                                        <button className='active'>All Hospitals</button>
                                    </li>
                                    <li>
                                        <button>California</button>
                                    </li>
                                    <li>
                                        <button>Florida</button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Add the slider here */}
                {/* <div className="col-12">
                    <Slider {...settings}>
                        <div className='branch-item' style={{ borderRadius: "20px" }}>
                            <div className="me-3 border" style={{ borderRadius: "20px" }}>
                                <img src="https://html.themewant.com/mediweb/assets/images/branch/04.jpg" className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title">Hopwell General Hospital</h5>
                                    <div className="location">
                                        <div className="location-side">
                                            <i className="fa-solid fa-location-dot"></i>
                                            <p className="mb--0">
                                                123 Main Street <br /> Hopewell, CA 90210
                                            </p>
                                        </div>
                                        <div className="right-stars">
                                            <span>2k reviews</span>
                                            <div className="stars-area">
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-solid fa-star"></i>
                                                <i className="fa-regular fa-star"></i>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='branch-item' style={{ borderRadius: "20px" }}>
                            <div className="me-3 border" style={{ borderRadius: "20px" }}>
                                <img src="https://html.themewant.com/mediweb/assets/images/branch/01.jpg" className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title">Card title</h5>
                                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card content.</p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                        <div className='branch-item' style={{ borderRadius: "20px" }}>
                            <div className="me-3 border" style={{ borderRadius: "20px" }}>
                                <img src="https://html.themewant.com/mediweb/assets/images/branch/02.jpg" className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title">Card title</h5>
                                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card content.</p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                        <div className='branch-item' style={{ borderRadius: "20px" }}>
                            <div className="me-3 border" style={{ borderRadius: "20px" }}>
                                <img src="https://html.themewant.com/mediweb/assets/images/branch/04.jpg" className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title">Card title</h5>
                                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card content.</p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>
                        <div className='branch-item' style={{ borderRadius: "20px" }}>
                            <div className="me-3 border" style={{ borderRadius: "20px" }}>
                                <img src="https://html.themewant.com/mediweb/assets/images/branch/03.jpg" className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title">Card title</h5>
                                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card content.</p>
                                    <a href="#" className="btn btn-primary">Go somewhere</a>
                                </div>
                            </div>
                        </div>

                    </Slider>
                </div> */}
                <div className="col-12">
                    <Slider {...settings}>
                        {branches.map((branch, index) => (
                            <BranchCard key={index} {...branch} />
                        ))}
                    </Slider>
                </div>
            </div>
        </div>
    );
};

export default Branch;
