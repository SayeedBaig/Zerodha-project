import React from 'react';

function Universe() {
    return ( 
         <div className="container mt-5 text-center">
  {/* Heading */}
  <h2 className="mb-2">The Zerodha Universe</h2>
  <p className="text-muted mb-5">
    Extend your trading and investment experience even further with our partner platforms
  </p>

  {/* Row 1 */}
  <div className="row mb-4">
    <div className="col-md-4 p-3">
      <img src="media/Images/Uni1.png" alt="Zerodha Fund House"
           className="img-fluid mx-auto d-block mb-3"
           style={{ height: "80px", objectFit: "contain" }} />
      <p className="text-muted small">
        Our asset management venture that is creating simple and transparent index
        funds to help you save for your goals.
      </p>
    </div>

    <div className="col-md-4 p-3">
      <img src="media/Images/Uni2.svg" alt="Sensibull"
           className="img-fluid mx-auto d-block mb-3"
           style={{ height: "80px", objectFit: "contain" }} />
      <p className="text-muted small">
        Options trading platform that lets you create strategies, analyze positions,
        and examine data points like open interest, FII/DII, and more.
      </p>
    </div>

    <div className="col-md-4 p-3">
      <img src="media/Images/Uni3.png" alt="Streak"
           className="img-fluid mx-auto d-block mb-3"
           style={{ height: "80px", objectFit: "contain" }} />
      <p className="text-muted small">
        Systematic trading platform that allows you to create and backtest
        strategies without coding.
      </p>
    </div>
  </div>

  {/* Row 2 */}
  <div className="row mb-5">
    <div className="col-md-4 p-3">
      <img src="media/Images/Uni4.png" alt="smallcase"
           className="img-fluid mx-auto d-block mb-3"
           style={{ height: "80px", objectFit: "contain" }} />
      <p className="text-muted small">
        Thematic investing platform that helps you invest in diversified baskets of
        stocks on ETFs.
      </p>
    </div>

    <div className="col-md-4 p-3">
      <img src="media/Images/Uni5.svg" alt="Tijori"
           className="img-fluid mx-auto d-block mb-3"
           style={{ height: "80px", objectFit: "contain" }} />
      <p className="text-muted small">
        Investment research platform that offers detailed insights on stocks,
        sectors, supply chains, and more.
      </p>
    </div>

    <div className="col-md-4 p-3">
      <img src="media/Images/Uni6.png" alt="Ditto"
           className="img-fluid mx-auto d-block mb-3"
           style={{ height: "80px", objectFit: "contain" }} />
      <p className="text-muted small">
        Personalized advice on life and health insurance. No spam and no
        mis-selling.
      </p>
    </div>
  </div>

  {/* Button */}
  <button className="btn btn-primary fs-5 px-4 py-2 mb-5">
    Sign up for free
  </button>
</div>


     );
}

export default Universe;