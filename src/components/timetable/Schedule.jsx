import "./Schedule.css";

const scheduleData = [
    { time: '8:00am', monday: 'Dr. Amelia\n8:00am-9:00am\nCardiology', tuesday: 'Dr. Emily Ava\n8:00am-9:00am\nNeurologist', wednesday: 'Dr. Jackson\n8:00am-9:00am\nMedicine', thursday: 'Dr. Sophia\n8:00am-9:00am\nCardiology', friday: 'Dr. William\n8:00am-9:00am\nCardiology', saturday: 'Dr. Alexander\n8:00am-9:00am\nCardiology', sunday: 'Dr. Thomas\n8:00am-9:00am\nPsychiatrist' },
    { time: '9:00am', monday: 'Dr. Amelia\n8:00am-9:00am\nCardiology', tuesday: 'Dr. Emily Ava\n8:00am-9:00am\nNeurologist', wednesday: 'Dr. Jackson\n8:00am-9:00am\nMedicine', thursday: 'Dr. Sophia\n8:00am-9:00am\nCardiology', friday: 'Dr. William\n8:00am-9:00am\nCardiology', saturday: 'Dr. Alexander\n8:00am-9:00am\nCardiology', sunday: 'Dr. Thomas\n8:00am-9:00am\nPsychiatrist' },
    { time: '10:00am', monday: 'Dr. Amelia\n8:00am-9:00am\nCardiology', tuesday: 'Dr. Emily Ava\n8:00am-9:00am\nNeurologist', wednesday: 'Dr. Jackson\n8:00am-9:00am\nMedicine', thursday: 'Dr. Sophia\n8:00am-9:00am\nCardiology', friday: 'Dr. William\n8:00am-9:00am\nCardiology', saturday: 'Dr. Alexander\n8:00am-9:00am\nCardiology', sunday: 'Dr. Thomas\n8:00am-9:00am\nPsychiatrist' },
    { time: "11:00am", monday: "Dr. Amelia\nCardiology", tuesday: "Dr. Emily Ava\nNeurologist", wednesday: "Dr. Jackson\nMedicine", thursday: "Dr. Sophia\nCardiology", friday: "Dr. William\nCardiology", saturday: "Dr. Alexander\nCardiology", sunday: "Dr. Thomas\nPsychiatrist" },
    { time: "12:00pm", monday: "Dr. Amelia\nCardiology", tuesday: "Dr. Emily Ava\nNeurologist", wednesday: "Dr. Jackson\nMedicine", thursday: "Dr. Sophia\nCardiology", friday: "Dr. William\nCardiology", saturday: "Dr. Alexander\nCardiology", sunday: "Dr. Thomas\nPsychiatrist" },
    { time: "01:00pm", monday: "Dr. Amelia\nCardiology", tuesday: "Dr. Emily Ava\nNeurologist", wednesday: "Dr. Jackson\nMedicine", thursday: "Dr. Sophia\nCardiology", friday: "Dr. William\nCardiology", saturday: "Dr. Alexander\nCardiology", sunday: "Dr. Thomas\nPsychiatrist" }
];

const Schedule = () => {
    return (
        <div className="schedule-table-parent">
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <h2 className="text-center">Doctor Appointment Schedule</h2>
                    </div>
                    <div className="col-12 table-responsive">
                        <table className="schedule-table">
                            <thead>
                                <tr>
                                    <th>Time / Day</th>
                                    <th>Monday</th>
                                    <th>Tuesday</th>
                                    <th>Wednesday</th>
                                    <th>Thursday</th>
                                    <th>Friday</th>
                                    <th>Saturday</th>
                                    <th>Sunday</th>
                                </tr>
                            </thead>
                            <tbody>
                                {scheduleData.map((row, index) => (
                                    <tr key={index}>
                                        <td className="border rounded-2">{row.time}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 === 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 === 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.monday}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 !== 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 !== 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.tuesday}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 === 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 === 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.wednesday}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 !== 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 !== 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.thursday}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 === 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 === 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.friday}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 !== 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 !== 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.saturday}</td>
                                        <td className="appointment" style={{
                                            backgroundColor: index % 2 === 0 ? '#5B67FC' : '#F1F1FF',
                                            color: index % 2 === 0 ? 'white' : 'black',
                                            padding: '15px',
                                            borderRadius: '8px',
                                        }}>{row.sunday}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Schedule;