import "./Special.css"
import heart from "../../assets/heart.svg"
import neuron from "../../assets/neuron.svg"
import knee from "../../assets/knee.svg"
import teeth from "../../assets/teeth.svg"
import brain from "../../assets/brain.svg"
import cancer from "../../assets/cancer.svg"
import kidney from "../../assets/kidney.svg"
import radio from "../../assets/radio.svg"
import medicine from "../../assets/medicine.svg"
import spine from "../../assets/spine.png"

const services = [
    { icon: heart, title: "Cardiology", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: neuron, title: "Neurology", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: knee, title: "Orthopedics", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: teeth, title: "Dental Care", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: brain, title: "Mental Health", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: cancer, title: "Cancer Care", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: kidney, title: "Kidney Transplant", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: radio, title: "Radiology", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
    { icon: medicine, title: "Medicine", description: "Diagnosis and treatment of heart & cardiovascular conditions." },
];

const Special = () => {
    return (
        <div className="main-services">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center">
                        <h2>Specialties & Procedures</h2>
                    </div>
                </div>
                <div className="row">
                    <div className="grid-parent">
                        {services.map((service, index) => (
                            <div className="special-card" key={index}>
                                <div className="service-card">
                                    <div className="logo">
                                        <img src={service.icon} alt="Icons" />
                                    </div>
                                    <div className="services">
                                        <h4>{service.title}</h4>
                                        <p>{service.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="side-image">
                <img src={spine} alt="spine image" />
            </div>
        </div>
    );
}

export default Special;