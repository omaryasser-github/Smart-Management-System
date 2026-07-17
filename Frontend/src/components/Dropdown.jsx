

const Dropdown = ({ label, options, selectedValue, onChange, placeholder = "Choose..." }) => {
  return (
    <div className="flex flex-col space-y-1">
      <label className="text-white text-sm font-medium">{label}</label>
      <select
        value={selectedValue}
        onChange={(e) => onChange(e.target.value)}
        className="bg-gray-50 text-gray-800 rounded-lg w-[270px] px-4 py-3 border-none outline-none cursor-pointer appearance-none focus:ring-2 focus:ring-purple-400"
      >
        <option value="" disabled hidden>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;