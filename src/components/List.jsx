import PropTypes from "prop-types";

const List = ({ services }) => {
    return (
        <div className="list-recommend">
            {services.map((service, index) => (
                <div className="list-items" key={index}>
                    <div className="icons">
                        <img src={service.icon} alt={service.title} />
                    </div>
                    <div className="text-content">
                        <h6>{service.title}</h6>
                        <p className="mb-0">{service.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

// Prop validation
List.propTypes = {
    services: PropTypes.arrayOf(
        PropTypes.shape({
            icon: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            description: PropTypes.string.isRequired,
        })
    ).isRequired,
};

export default List;
