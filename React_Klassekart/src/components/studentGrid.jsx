import '../styles/studentGrid.css'

let studentList = [
    { id: 0, name: 'Alice' },
    { id: 1, name: 'Bob' },
    { id: 2, name: 'Charlie' },
    { id: 3, name: 'Quan Deil Dingol' }
]

let newStudentList = [

]

export default function StudentGrid() {

    const randomiseStudents = () => {
        for (let i = 0; i < studentList.length; i++) {
            let randomIndex = Math.floor(Math.random() * studentList.length);
            newStudentList.push(studentList[randomIndex]);
            studentList.splice(randomIndex, 1);
            console.log(newStudentList);
        }
    };


    return (
        <div className="container">
            <div className="student-grid">
                <div className="student-card">{newStudentList[0]?.name || "No student"}</div>
                <div className="student-card">{newStudentList[1]?.name || "No student"}</div>
                <div className="student-card">{newStudentList[2]?.name || "No student"}</div>
                <div className="student-card">{newStudentList[3]?.name || "No student"}</div>
            </div>
            <button onClick={randomiseStudents}>Randomise Students</button>
        </div>
    )
}