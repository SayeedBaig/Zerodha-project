// import React from "react";
// import Investment from "./InvestmentOpt";
// import Hero from "./Hero";
// function Signup() {
//   return (
//     <div className="container">
//       <div className="top-section">
//         <h1 className="fs-1">Open a free demat and trading account online</h1>
//         <p>
//           Start investing brokerage free and join a community of 1.6+ crore
//           investors and traders
//         </p>
//       </div>

//       <div className="main-content">
    
//         <div className="left-section">
//           <img
//             src="media/Images/signupfor.svg"
//             alt="Signup Preview"
//             style={{ width: "90%" }}
//           />
//         </div>

//         <div className="right-section">
//           <h2>Signup now</h2>
//           <p className="subtext">Or track your existing application</p>

//           <form className="signup-form">
//             <div className="mobile-input">
//               <span className="country-code">🇮🇳 +91</span>
//               <input
//                 type="text"
//                 placeholder="Enter your mobile number"
//                 required
//               />
//             </div>
//             <button type="submit" className="otp-btn">
//               Get OTP
//             </button>
//           </form>

//           <p className="terms">
//             By proceeding, you agree to the Zerodha{" "}
//             <a href="#">terms</a> &amp; <a href="#">privacy policy</a>
//           </p>

//           <p className="nri">
//             Looking to open NRI account? <a href="#">Click here</a>
//           </p>
//         </div>
//       </div>
//       <Investment/>
//       <Hero/>
//     </div>
    
//   );
// }

// export default Signup;



import React, { useState } from "react";
import Investment from "./InvestmentOpt";
import Hero from "./Hero";

function Signup() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  // Step 1: Send OTP (dummy)
  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phone.length === 10) {
      alert("OTP sent to " + phone + " (use 1234 as dummy OTP)");
      setOtpSent(true);
    } else {
      alert("Please enter a valid 10-digit mobile number");
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp === "1234") {
      alert("OTP Verified ✅ Redirecting to dashboard...");
      // redirect to dashboard app
      window.location.href =
        process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";
    } else {
      alert("Invalid OTP ❌ Try again");
    }
  };

  return (
    <div className="container">
      <div className="top-section">
        <h1 className="fs-1">Open a free demat and trading account online</h1>
        <p>
          Start investing brokerage free and join a community of 1.6+ crore
          investors and traders
        </p>
      </div>

      <div className="main-content">
        {/* Left Section */}
        <div className="left-section">
          <img
            src="media/Images/signupfor.svg"
            alt="Signup Preview"
            style={{ width: "90%" }}
          />
        </div>

        {/* Right Section */}
        <div className="right-section">
          <h2>Signup now</h2>
          <p className="subtext">Or track your existing application</p>

          {!otpSent ? (
            // Step 1: Enter mobile number
            <form onSubmit={handleSendOtp} className="signup-form">
              <div className="mobile-input">
                <span className="country-code">🇮🇳 +91</span>
                <input
                  type="text"
                  placeholder="Enter your mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="otp-btn">
                Get OTP
              </button>
            </form>
          ) : (
            // Step 2: Enter OTP
            <form onSubmit={handleVerifyOtp} className="signup-form">
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
              <button type="submit" className="otp-btn">
                Verify OTP
              </button>
            </form>
          )}

          <p className="terms">
            By proceeding, you agree to the Zerodha{" "}
            <a href="#">terms</a> &amp; <a href="#">privacy policy</a>
          </p>

          <p className="nri">
            Looking to open NRI account? <a href="#">Click here</a>
          </p>
        </div>
      </div>

      {/* Keep your extra sections */}
      <Investment />
      <Hero />
    </div>
  );
}

export default Signup;
