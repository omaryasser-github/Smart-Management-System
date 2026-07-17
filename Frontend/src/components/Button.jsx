const Button = ({
  text,
  variant = "primary",
  onClick,
  type = "button",
  disabled = false,
  className = "",
  ...props
}) => {
  const baseStyles =
    "w-[200px] py-3 rounded-md font-medium flex items-center justify-center gap-2 transition";

  const variants = {
    primary: "bg-purple-600 text-white hover:bg-purple-700 disabled:opacity-50",
    secondary: "bg-gray-500 text-white hover:bg-gray-600 disabled:opacity-50",
    google: "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {text}
    </button>
  );
};

export default Button;
