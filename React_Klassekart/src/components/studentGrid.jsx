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

function pairKey(a, b) {
    return [a, b].sort().join('|');
}

function randomiseStudents(students, pairHistory) {
    let newStudentList = [];
    let attempts = 0;
    let hasOldPair = false;

    do {
        const shuffled = shuffle(students);
        newStudentList = [];
        hasOldPair = false;

        for (let i = 0; i < shuffled.length; i += 2) {
            if (shuffled[i + 1]) {
                const a = shuffled[i];
                const b = shuffled[i + 1];
                const key = pairKey(a, b);

                if (pairHistory.has(key)) {
                    hasOldPair = true;
                    console.log('Old pair found:', key);
                    break;
                }

                newStudentList.push([a, b]);
            }
        }

        attempts++;
    } while (hasOldPair && attempts < 200);

    return newStudentList;
}

export default function StudentGrid() {
    const [studentList, setStudentList] = useState([])
    const [pairHistory, setPairHistory] = useState(new Set())

    function newClassroomMap() {
        const newMap = randomiseStudents(students, pairHistory);

        const newHistory = new Set(pairHistory);

        newMap.forEach(([a, b]) => {
            const key = pairKey(a, b);
            console.log('Adding pair:', key);
            newHistory.add(key);
        });

        console.log('Pair history size:', newHistory.size);

        setStudentList(newMap);
        setPairHistory(newHistory);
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