import React from "react";

function Education() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* Left side image */}
        <div className="col-md-6 p-4 text-center">
          <img
            src="media/Images/education.svg"
            alt="Education"
            className="img-fluid"
            style={{ maxHeight: "350px" }}
          />
        </div>

        {/* Right side text */}
        <div className="col-md-6 mt-4 mt-md-0">
          <h1 className="mb-3 fs-2 fw-bold">
            Free and Open Market Education
          </h1>

          <p className="mt-3 text-muted">
            Varsity, the largest online stock market education book in the
            world, covering everything from the basics to advanced trading.
          </p>

          <a href='' className='mr-5' style={{textDecoration:"none"}}>Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>

          <p className="mt-4 text-muted">
            TradingQ&amp;A, the most active trading and investment community in
            India for all your market-related queries.
          </p>

          <a href='' className='mr-5' style={{textDecoration:"none"}}>TradingQ&A <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>
  );
}

export default Education;
