import "../components/style/input.css";

function Input({
  type = "text",
  placeholder = "Enter text",
  value = "",
  onChange = () => {}
}) {
  return (
    <div className="input-container">
      <input
        className="input-field"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default Input;