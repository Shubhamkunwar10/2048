import { useState, type FormEvent } from "react";
import Mobile from "./Mobile";
import Password from "./Password";
import { useDispatch, useSelector } from "react-redux";
import { selectOtpTypeState } from "../redux/slices/otpService/otpSlice";
import { signUpUser, loginUser } from "../redux/slices/auth/authActions";
import { type AppDispatch } from "../redux/store";

const SignUpRight: React.FC = () => {
  const [isLoginMode, setIsLoginMode] = useState(false); // toggle between signup/login
  const [validationMessage, setValidationMessage] = useState<string>("");
  const dispatch = useDispatch<AppDispatch>();
  const otpState = useSelector(selectOtpTypeState("auth"));
  const { isOtpVerified: isOtpVerifiedMobile } = otpState;

  const [countryCode] = useState<string>("+91");
  const [mobile, setMobile] = useState<string>("");
  const [mobileOtp, setMobileOtp] = useState<string>("");
  const [mobileOtpCountdown, setMobileOtpCountdown] = useState<number>(0);
  const [mobileCountdownActive, setMobileCountdownActive] =
    useState<boolean>(false);

  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [passwordMatchError, setPasswordMatchError] = useState<string | null>(
    ""
  );
  const [passwordStrength, setPasswordStrength] = useState<
    "Weak" | "Medium" | "Strong" | "" | null
  >("");

  const [formState, setFormState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const onFormSuccess = () => {
    setFormState("success");
    setMobile("");
    setPassword("");
    setConfirmPassword("");
    setMobileOtp("");
    // Redirect after login/signup success
    // navigate("/seller-dashboard"); // optional
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationMessage("");

    if (!isOtpVerifiedMobile) {
      setValidationMessage("Please Verify Mobile OTP");
      return;
    }

    if (!mobile || !password || (!isLoginMode && password !== confirmPassword)) {
      setValidationMessage(
        "Please fill in all required fields and ensure passwords match."
      );
      return;
    }

    setFormState("loading");

    try {
      if (isLoginMode) {
        // Login flow
        dispatch(
          loginUser({
            phone: mobile,
            countryCode,
            password,
            onFormSuccess,
          })
        );
      } else {
        // Signup flow
        dispatch(
          signUpUser({
            phone: mobile,
            countryCode,
            password,
            onFormSuccess,
          })
        );
      }
    } catch (error: any) {
      setFormState("error");
      setValidationMessage(error?.message || "An error occurred. Please try again.");
    }
  };

  return (
    <div className="w-full p-4 md:w-1/2 transition-transform duration-500">
      <div className="w-full text-center py-8">
        <h1 className="text-[#194F9F] text-xl font-bold mb-3">
          {isLoginMode
            ? "Login to Your Seller Dashboard"
            : "Onboard with us as a Travel Agent"}
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <Mobile
          mobile={mobile}
          setMobile={setMobile}
          mobileOtp={mobileOtp}
          setMobileOtp={setMobileOtp}
          mobileOtpCountdown={mobileOtpCountdown}
          mobileCountdownActive={mobileCountdownActive}
          setMobileCountdownActive={setMobileCountdownActive}
          setMobileOtpCountdown={setMobileOtpCountdown}
        />

        <Password
          password={password}
          setPassword={setPassword}
          confirmPassword={confirmPassword}
          setConfirmPassword={setConfirmPassword}
          passwordStrength={passwordStrength}
          setPasswordMatchError={setPasswordMatchError}
          passwordMatchError={passwordMatchError}
          setPasswordStrength={setPasswordStrength}
          isLoginMode={isLoginMode} 
        />

        <button
          type="submit"
          className="w-full text-white py-3 px-4 mt-3 rounded-md bg-[#194F9F] transition-all"
          disabled={formState === "loading"}
        >
          {formState === "loading"
            ? "Submitting..."
            : isLoginMode
            ? "Login"
            : "Sign Up"}
        </button>

        {validationMessage && (
          <div className="text-red-500 text-[12px]">{validationMessage}</div>
        )}
        {formState === "success" && (
          <div className="text-green-500 text-[12px] mt-2">
            Form submitted successfully!
          </div>
        )}

        <div className="relative w-full flex py-3 items-center justify-center">
          <span className="absolute inset-x-0 h-px bg-gray-300" />
          <span className="relative bg-white dark:bg-neutral-900 px-4 text-sm text-blue-500 text-opacity-60">
            {isLoginMode ? "New Seller?" : "Already a Seller?"}
          </span>
        </div>
      </form>

      <button
        onClick={() => setIsLoginMode(!isLoginMode)}
        className="w-full flex items-center justify-center px-8 py-3 text-sm font-semibold text-center transition duration-100 border rounded-lg outline-none text-secondaryColor border-secondaryColor mt-2"
      >
        {isLoginMode ? "Register Now" : "Login to Dashboard"}
      </button>
    </div>
  );
};

export default SignUpRight;
