import '../styles/studentGrid.css'
import { useState } from 'react'

const students = [
    'Alice',
    'Bob',
    'Charlie',
    'Diana',
    'Ethan',
    'Fiona',
    'George',
    'Hannah',
    'Steave',
    'ivy',
    'Jack',
    'Kathy',
    'Liam',
    'Mia',
    'Noah',
    'Olivia',
    'Paul',
    'Quinn',
    'Rachel',
    'Sam',
    'Tina',
    'Uma',
    'Vince',
    'Wendy',
    'Xander',
    'Yara',
    'Zane',
    'Oliver',
];

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function randomiseStudents(students, previousStudentList) {
    let newStudentList = [];
    let attempts = 0;

    do {
        const shuffled = shuffle(students);
        newStudentList = [];

        for (let i = 0; i < shuffled.length; i += 2) {
            newStudentList.push([shuffled[i], shuffled[i + 1]]);
        }

        attempts++;
    } while (
        previousStudentList.some(prev =>
            newStudentList.some(
                pair =>
                    prev.includes(pair[0]) && prev.includes(pair[1])
            )
        ) && attempts < 100
    );

    return newStudentList;
}

export default function StudentGrid() {
    const [studentList, setStudentList] = useState([])
    const [previousStudentList, setPreviousStudentList] = useState([])

    function newClassroomMap() {
        const newMap = randomiseStudents(students, previousStudentList);
        setStudentList(newMap);
        setPreviousStudentList(newMap);
    } 


    return (
        <div className="container">
            <h1>Classroom Map</h1>
            <div className="classroom-map">
                {studentList.map((desk, index) => (
                    <div key={index} className="desk">
                        <div className="student">{desk[0]}</div>
                        <div className="student">{desk[1]}</div>
                    </div>
                ))}
            </div>
            <button onClick={newClassroomMap}>make new classroom map</button>
        </div>
    )
}