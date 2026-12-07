import './App.css'


interface StatBadgeProps {
    label: string;
    value: string | number;
}


export default function StatBadge({label, value}: StatBadgeProps){
    return (
        <div className="StatBadge">
            <span className="StatBadge-label">{label}</span>
            <br ></br>
            <span className="StatValue">{value}</span>
        </div>
    )
}
            
