import InputField from "../components/InputField";
import Button from "../components/Button";
import Logo from "../components/logo";
import Header from "../components/Header";
import login from "../assets/login.jpeg";
import { Link } from "react-router-dom";

const LoginPage = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
      {/* MAIN BOX */}
      <div className="flex w-full max-w-4xl bg-white rounded-lg overflow-hidden shadow-lg">
        {/* LEFT IMAGE */}
        <div className="hidden md:flex w-1/2 relative items-center justify-center bg-gray-100">
          <img
            src={login}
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
              to="signup"
              className="px-6 py-3 rounded-md bg-gray-600 hover:bg-purple-700 transition font-medium"
            >
              Go to Signup
            </Link>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="w-full md:w-1/2 p-8">
          <Logo className="text-black" />
          <Header header="Sign up to Event Hive" />

          <form>
            <InputField label="Your Email" placeholder="Enter your email" />

            <InputField
              label="Password"
              type="password"
              placeholder="Enter your password"
            />

            <Button text="Sign In" />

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

export default LoginPage;
