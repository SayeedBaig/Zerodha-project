import React from "react";

function Charges() {
  return (
    <div className="container mt-5">
      {/* Charges for account opening */}
      <h5 className="fw-bold mb-3">Charges for account opening</h5>
      <table className="table table-bordered">
        <tbody>
          <tr>
            <td>Online account</td>
            <td><span className="badge bg-success">FREE</span></td>
          </tr>
          <tr>
            <td>Offline account</td>
            <td><span className="badge bg-success">FREE</span></td>
          </tr>
          <tr>
            <td>NRI account (offline only)</td>
            <td>₹ 500</td>
          </tr>
          <tr>
            <td>Partnership, LLP, HUF, or Corporate accounts (offline only)</td>
            <td>₹ 500</td>
          </tr>
        </tbody>
      </table>

      {/* Demat AMC */}
      <h5 className="fw-bold mt-5 mb-3">Demat AMC (Annual Maintenance Charge)</h5>
      <table className="table table-bordered">
        <tbody>
          <tr>
            <td>Value of holdings</td>
            <td>AMC</td>
          </tr>
          <tr>
            <td>Up to ₹4 lakh</td>
            <td><span className="badge bg-success">FREE</span></td>
          </tr>
          <tr>
            <td>₹4 lakh - ₹10 lakh</td>
            <td>₹ 100 per year, charged quarterly*</td>
          </tr>
          <tr>
            <td>Above ₹10 lakh</td>
            <td>₹ 300 per year, charged quarterly</td>
          </tr>
        </tbody>
      </table>
      <p className="text-muted small">
        * Lower AMC is applicable only if the account qualifies as a Basic Services Demat Account (BSDA). 
        BSDA account holders cannot hold more than one demat account. To learn more about BSDA, click here.
      </p>

      {/* Optional Value Added Services */}
      <h5 className="fw-bold mt-5 mb-3">Charges for optional value added services</h5>
      <table className="table table-bordered">
        <tbody>
          <tr>
            <td>Service</td>
            <td>Billing Frequency</td>
            <td>Charges</td>
          </tr>
          <tr>
            <td>Tickertape</td>
            <td>Monthly / Annual</td>
            <td>Free: 0 | Pro: 249/2399</td>
          </tr>
          <tr>
            <td>Smallcase</td>
            <td>Per transaction</td>
            <td>Buy &amp; Invest: 100 | SIP: 10</td>
          </tr>
          <tr>
            <td>Kite Connect</td>
            <td>Monthly</td>
            <td>Connect: 500 | Personal: Free</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Charges;
