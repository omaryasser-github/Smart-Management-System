const InputField = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  className = "",
  ...props
}) => {
  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        name={name}
        className={`w-full px-4 py-3 rounded-md bg-gray-100 border border-gray-200 
                   focus:outline-none focus:ring-2 focus:ring-purple-500 ${className}`}
        {...props}
      />
    </div>
  );
};

export default InputField;
