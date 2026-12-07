
import PropTypes from 'prop-types'
import './App.css'


interface StatBadgeProps {
    label: string;
    value: string | number;
}



export default function StatBadge({label, value}: StatBadgeProps){
    return (
        <div className="statBadge">
            <span className="statLabel">{label}</span>
            <br ></br>
            <span className="statValue">{value}</span>
        </div>
    )
}
       
StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired
}
