import "../components/style/buttonStyle.css";

function Button({
  type,
  text = "No text provided",
  action = () => alert("Function not provided"),
}) {
  return (
    <button
      className={`button ${type}`}
      onClick={action}
    >
      {text}
    </button>
  );
}

export default Button;