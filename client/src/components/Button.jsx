import "../styles/Button.css";
function Button({ text, onClick, className = "" }) {
  return (
    <button
      className={`custom-btn ${className}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}

export default Button;