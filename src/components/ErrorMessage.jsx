import './ErrorMessage.css';

const ErrorMessage = ({ error }) => {
  return (
    <div className={`error-container ${!error ? 'hidden' : ''}`}>
      <div role="alert" className="error-alert">
        <svg stroke="currentColor" viewBox="0 0 24 24" fill="none" className="error-icon" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 16h-1v-4h1m0-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <p className="error-message">{error}</p>
      </div>
    </div>
  );
}

export default ErrorMessage;
