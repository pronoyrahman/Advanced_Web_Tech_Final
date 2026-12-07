
import './App.css'

interface courseTagProps {
    courseName: string;
    color: string;
}


export default function CourseTag({courseName, color}: courseTagProps){
    return (
        <span className="CourseTag" style={{backgroundColor: color}}>  {courseName}</span>
    )
}