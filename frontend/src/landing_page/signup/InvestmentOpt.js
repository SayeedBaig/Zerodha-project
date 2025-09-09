import React from "react";


function Investment() {
  return (
    <div>

      {/* Investment Options Section */}
      <div className="investment-section">
        <h2 className="fs-2">Investment options with Zerodha demat account</h2>
        <div className="investment-grid">
          <div className="investment-card">
            <img src="media/Images/inv1.svg" alt="Stocks" />
            <h3>Stocks</h3>
            <p>Invest in all exchange-listed securities</p>
          </div>
          <div className="investment-card">
            <img src="media/Images/inv2.svg" alt="Mutual funds" />
            <h3>Mutual funds</h3>
            <p>Invest in commission-free direct mutual funds</p>
          </div>
          <div className="investment-card">
            <img src="media/Images/inv3.svg" alt="IPO" />
            <h3>IPO</h3>
            <p>Apply to the latest IPOs instantly via UPI</p>
          </div>
          <div className="investment-card">
            <img src="media/Images/inv4.svg" alt="Futures & Options" />
            <h3>Futures & options</h3>
            <p>
              Hedge &amp; mitigate market risk through simplified F&amp;O trading
            </p>
          </div>
        </div>
        <button className="explore-btn">Explore Investments</button>
      </div>

       {/* Steps Section */}
<div className="steps-section " >
  <h2 className="fs-2">Steps to open a demat account with Zerodha</h2>
  <div className="steps-content">
    {/* Left Image */}
    <div className="steps-image col-6">
      <img src="media/Images/inv5.svg" alt="Steps Illustration" />
    </div>

    {/* Right Steps */}
    <div className="steps-list col-6">
      <div className="step-item">
        <span className="step-number">01</span>
        <p>Enter the requested details</p>
      </div>
      <hr />
      <div className="step-item">
        <span className="step-number">02</span>
        <p>Complete e-sign &amp; verification</p>
      </div>
      <hr />
      <div className="step-item">
        <span className="step-number">03</span>
        <p>Start investing!</p>
      </div>
    </div>
  </div>
</div>

</div>
  );
}

export default Investment;
