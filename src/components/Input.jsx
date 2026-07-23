import "./Input.css";

function Input({
  type = "text",
  value,
  onChange,
  placeholder = "Escribe aquí...",
  name,
  id,
  disabled = false,
}) {
  return (
    <input
      className="input"
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      name={name}
      id={id}
      disabled={disabled}
    />
  );
}

export default Input;