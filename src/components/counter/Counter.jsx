import "./Counter.css"

const Counter = () => {
    // Counter data
    const counters = [
        {
            icon: 'https://html.themewant.com/mediweb/assets/images/counter/01.svg',
            count: "214+",
            label: "Our Doctors",
        },
        {
            icon: 'https://html.themewant.com/mediweb/assets/images/counter/02.svg',
            count: "300+",
            label: "Satisfied Patients",
        },
        {
            icon: 'https://html.themewant.com/mediweb/assets/images/counter/03.svg',
            count: "150+",
            label: "Successful Surgeries",
        },
        {
            icon: 'https://html.themewant.com/mediweb/assets/images/counter/04.svg',
            count: "50+",
            label: "Medical Awards",
        },
    ];

    return (
        <>
            <div className="counter-section">
                <div className="container">
                    <div className="row">
                        {counters.map((counter, index) => (
                            <div className="col-md-3 col-sm-6" key={index}>
                                <div className="single-counter text-center">
                                    <div className="icons mb-3">
                                        <img src={counter.icon} alt={counter.label} />
                                    </div>
                                    <h2 className="counter-count">{counter.count}</h2>
                                    <p>{counter.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Counter;
