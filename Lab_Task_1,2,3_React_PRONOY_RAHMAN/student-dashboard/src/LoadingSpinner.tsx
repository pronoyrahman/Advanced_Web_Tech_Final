
import PropTypes from 'prop-types'
import './App.css'

interface loadingSpinnerProps {
    message:string
}

export default function LoadingSpinner({ message }: loadingSpinnerProps) {
    return (
        <div className="loadingBox">
            <div className="spinner"></div>
            <p className="loadingText">{message}</p>
        </div>
    );
}

LoadingSpinner.propTypes = {
    message: PropTypes.string.isRequired
}