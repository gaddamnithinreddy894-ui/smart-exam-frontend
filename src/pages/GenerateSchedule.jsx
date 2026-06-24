import { useState } from "react"

import axios from "axios"

import AdminSidebar from "../components/AdminSidebar"

import { useNavigate } from "react-router-dom"


function GenerateSchedule() {
    

    const navigate = useNavigate()

    const [branch, setBranch] = useState("CSE")
    
const [year, setYear] = useState("1")

const [semester, setSemester] = useState("1")



    const [subjectCode, setSubjectCode] = useState("")

    const [subjectName, setSubjectName] = useState("")

    const [examDate, setExamDate] = useState("")

    const [examTime, setExamTime] = useState("")

    const [subjects, setSubjects] = useState([])


    // ADD SUBJECT

    const addSubject = () => {

        if (

            !subjectCode ||

            !subjectName ||

            !examDate ||

            !examTime

        ) {

            alert("Fill all fields")

            return
        }

    
const newSubject = {

    id: Date.now(),

    branch,

    year,

    semester,

    subject_code: subjectCode,

    subject_name: subjectName,

    exam_date: examDate,

    exam_time: examTime

}


        setSubjects([...subjects, newSubject])

        setSubjectCode("")
        setSubjectName("")
        setExamDate("")
        setExamTime("")
    }


    // DELETE SUBJECT

    const deleteSubject = (id) => {

        const filtered = subjects.filter(

            (subject) => subject.id !== id
        )

        setSubjects(filtered)
    }


    // SAVE ALL SUBJECTS INTO SQLITE

    const saveSchedules = async () => {

        try {

            for (const subject of subjects) {

                await axios.post(

                    "http://127.0.0.1:8000/schedule/add",

                    null,

                    {

                        
params: {

    branch: subject.branch,

    year: subject.year,

    semester: subject.semester,

    subject_code: subject.subject_code,

    subject_name: subject.subject_name,

    exam_date: subject.exam_date,

    exam_time: subject.exam_time

}


                    }

                )
            }

            alert("Schedules Saved Successfully")

            setSubjects([])

           navigate("/schedule-review")
navigate(

    "/schedule-review",

    {

        state: {

            branch,

            year,

            semester,

            subjects

        }

    }

)



        }

        catch (error) {

            console.log(error)

            alert("Failed To Save Schedule")

        }

    }


    return (

        <div className="flex min-h-screen bg-gray-100">

            <AdminSidebar />

            <div className="flex-1 p-8">

                <h1 className="text-4xl font-bold text-blue-700 mb-2">

                    Generate Exam Schedule

                </h1>

                <p className="text-gray-600 mb-8">

                    Step 1 : Add subjects for each branch

                </p>

                <div className="bg-white rounded-2xl shadow-lg p-8">


                    {/* BRANCH */}

                    <div className="mb-6">

                        <label className="font-bold">

                            Select Branch

                        </label>

                        <select

                            value={branch}

                            onChange={(e) => setBranch(e.target.value)}

                            className="w-full border p-3 rounded-lg mt-2"

                        >

                            <option>CSE</option>

                            <option>ECE</option>

                            <option>EEE</option>

                            <option>MECH</option>

                        </select>

                    </div>
                    
{/* YEAR */}

<div className="mb-6">

    <label className="font-bold">

        Select Year

    </label>

    <select

        value={year}

        onChange={(e) => setYear(e.target.value)}

        className="w-full border p-3 rounded-lg mt-2"

    >

        <option value="1">1 Year</option>

        <option value="2">2 Year</option>

        <option value="3">3 Year</option>

        <option value="4">4 Year</option>

    </select>

</div>


{/* SEMESTER */}

<div className="mb-6">

    <label className="font-bold">

        Select Semester

    </label>

    <select

        value={semester}

        onChange={(e) => setSemester(e.target.value)}

        className="w-full border p-3 rounded-lg mt-2"

    >

        <option value="1">Semester 1</option>

        <option value="2">Semester 2</option>

    </select>

</div>




                    {/* INPUTS */}

                    <div className="grid grid-cols-4 gap-4 mb-6">

                        <input

                            type="text"

                            placeholder="Subject Code"

                            value={subjectCode}

                            onChange={(e) => setSubjectCode(e.target.value)}

                            className="border p-3 rounded-lg"

                        />

                        <input

                            type="text"

                            placeholder="Subject Name"

                            value={subjectName}

                            onChange={(e) => setSubjectName(e.target.value)}

                            className="border p-3 rounded-lg"

                        />

                        <input

                            type="date"

                            value={examDate}

                            onChange={(e) => setExamDate(e.target.value)}

                            className="border p-3 rounded-lg"

                        />

                        <input

                            type="time"

                            value={examTime}

                            onChange={(e) => setExamTime(e.target.value)}

                            className="border p-3 rounded-lg"

                        />

                    </div>


                    {/* ADD BUTTON */}

                    <button

                        onClick={addSubject}

                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg mb-8"

                    >

                        Add Subject

                    </button>


                    {/* TABLE */}

                    <table className="w-full border-collapse">

                        <thead>

                            <tr className="bg-blue-700 text-white">

                                <th className="p-3">#</th>

                                <th className="p-3">Subject Code</th>

                                <th className="p-3">Subject Name</th>

                                <th className="p-3">Date</th>

                                <th className="p-3">Time</th>

                                <th className="p-3">Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                subjects.map((subject, index) => (

                                    <tr

                                        key={subject.id}

                                        className="border-b text-center"

                                    >

                                        <td className="p-3">

                                            {index + 1}

                                        </td>

                                        <td className="p-3">

                                            {subject.subject_code}

                                        </td>

                                        <td className="p-3">

                                            {subject.subject_name}

                                        </td>

                                        <td className="p-3">

                                            {subject.exam_date}

                                        </td>

                                        <td className="p-3">

                                            {subject.exam_time}

                                        </td>

                                        <td className="p-3">

                                            <button

                                                onClick={() => deleteSubject(subject.id)}

                                                className="bg-red-500 text-white px-4 py-2 rounded-lg"

                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>


                    {/* SAVE BUTTON */}

                    <div className="mt-10 flex gap-4">

                        <button

                            onClick={saveSchedules}

                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl text-lg font-bold"

                        >

                            Save & Go Next

                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default GenerateSchedule