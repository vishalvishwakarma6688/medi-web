const BranchCard = ({ image, title, address, reviews, text, buttonText }) => {
    return (
      <div className="branch-item" style={{ borderRadius: "20px" }}>
        <div className="me-3 border" style={{ borderRadius: "20px" }}>
          <img src={image} className="card-img-top" alt={title} />
          <div className="card-body p-4">
            <h5 className="card-title">{title}</h5>
            {address && (
              <div className="location">
                <div className="location-side">
                  <i className="fa-solid fa-location-dot"></i>
                  <p className="mb--0">{address}</p>
                </div>
                {reviews && (
                  <div className="right-stars">
                    <span>{reviews.count} reviews</span>
                    <div className="stars-area">
                      {Array.from({ length: 5 }, (_, index) => (
                        <i
                          key={index}
                          className={`fa-solid fa-star ${
                            reviews.stars > index ? '' : 'fa-regular'
                          }`}
                        ></i>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
            {text && <p className="card-text">{text}</p>}
            {buttonText && <a href="#" className="btn btn-primary">{buttonText}</a>}
          </div>
        </div>
      </div>
    );
  };
  


export default BranchCard;