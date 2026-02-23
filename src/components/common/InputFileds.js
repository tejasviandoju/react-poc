
function InputField({ label, type, value, onChange, name, error }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <input
        type={type}
        value={value}
        name={name}
        onChange={onChange}
      />
      {error && <small className="error">{error}</small>}
    </div>
  );
}

export default InputField;
