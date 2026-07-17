import InputField from "../components/InputField";
import Button from "../components/Button";
import Logo from "../components/logo";
import Header from "../components/Header";
import signup from "../assets/signup.jpeg";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          password,
          confirmPassword,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        console.log("✅ Signup successful:", result);
        alert("Account created successfully!");
        navigate("/");
      } else {
        console.error("❌ Signup failed:", result.error);
        alert("Error: " + (result.error || "Something went wrong"));
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Failed to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
      {/* MAIN BOX */}
      <div className="flex w-full max-w-4xl bg-white rounded-lg overflow-hidden shadow-lg">
        {/* LEFT IMAGE */}
        <div className="hidden md:flex w-1/2 relative items-center justify-center bg-gray-100">
          <img
            src={signup}
            alt="Event Hive"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Already have an account?
            </h2>

            <p className="text-sm text-gray-200 mb-6">
              Login now and manage your events easily
            </p>

            <Link
              to="login"
              className="px-6 py-3 rounded-md bg-gray-600 hover:bg-purple-700 transition font-medium"
            >
              Go to Login
            </Link>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 p-8">
          <Logo className="text-black " />
          <Header header="Sign up to Event Hive" />

          <form onSubmit={handleSubmit}>
            <InputField label="Your Name" placeholder="Enter your name" />

            <InputField
              label="Password"
              type="password"
              placeholder="Enter your password"
            />

            <InputField
              label="Confirm Password"
              type="password"
              placeholder="Enter your password"
            />

            <Button text="Sign Up" />

            <div className="text-center text-sm text-gray-400 my-4">Or</div>

            <Button
              text="Sign up with Google"
              variant="google"
              icon={
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="google"
                  className="w-5 h-5"
                />
              }
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
