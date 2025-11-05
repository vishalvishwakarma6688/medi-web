import "./Carousel.css";

const Carousel = () => {
    const images = [
        "https://html.themewant.com/mediweb/assets/images/brand/02.webp",
        "https://html.themewant.com/mediweb/assets/images/brand/03.webp",
        "https://html.themewant.com/mediweb/assets/images/brand/01.webp",
        "https://html.themewant.com/mediweb/assets/images/brand/02.webp",
        "https://html.themewant.com/mediweb/assets/images/brand/03.webp",
    ];

    return (
        <div className="custom-carousel-container">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <div className="custom-carousel-track">
                            {images.map((image, index) => (
                                <div className="custom-carousel-item" key={index}>
                                    <img className="custom-img-fluid" src={image} alt={`Slide ${index + 1}`} />
                                </div>
                            ))}
                            {images.map((image, index) => (
                                <div className="custom-carousel-item" key={index + images.length}>
                                    <img className="custom-img-fluid" src={image} alt={`Duplicate Slide ${index + 1}`} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Carousel;
