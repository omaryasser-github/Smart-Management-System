import {Link} from "react-router-dom"
const Logo = ({ className }) => {
  return (
    <Link to="/" className="text-center text-4xl font-bold ">
      <span className={` ${className}`}> Event</span>{" "}
      <span className="text-purple-600">Hive</span>
    </Link>
  );
};

export default Logo;
