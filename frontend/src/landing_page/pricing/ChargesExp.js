import React from "react";

function ChargesExplained() {
  return (
    <div className="container mt-5">
      <h3 className="fw-bold mb-4">Charges explained</h3>
      <div className="row">
        {/* Left Column */}
        <div className="col-md-6">
          <h6 className="fw-bold">Securities/Commodities transaction tax</h6>
          <p>
            Tax by the government when transacting on the exchanges. Charged as above on both buy and sell sides when trading equity delivery. 
            Charged only on selling side when trading intraday or on F&O. 
            <br /> When trading at Zerodha, STT/CTT can be a lot more than the brokerage we charge. Important to keep a tab.
          </p>

          <h6 className="fw-bold">Transaction/Turnover Charges</h6>
          <p>
            Charged by exchanges (NSE, BSE, MCX) on the value of your transactions.
            <br /> BSE has revised transaction charges in XC, XD, XT, Z and ZP groups to ₹10,000 per crore turnover.
            <br /> BSE has revised charges in SS and ST groups to ₹10,000 per crore of gross turnover.
            <br /> BSE has revised charges for group A, B and other non-exclusive scrips at ₹375 per crore turnover.
            <br /> BSE has revised charges in M, MT, TS and MS groups to ₹275 per crore of gross turnover.
          </p>

          <h6 className="fw-bold">Call &amp; trade</h6>
          <p>
            Additional charges of ₹50 per order for orders placed through a dealer at Zerodha including auto square off orders.
          </p>

          <h6 className="fw-bold">Stamp charges</h6>
          <p>
            Stamp charges by the Government of India as per the Indian Stamp Act of 1899 for transactions in instruments on the stock exchanges and depositories.
          </p>

          <h6 className="fw-bold">NRI brokerage charges</h6>
          <p>
            ₹100 per order for futures and options. <br />
            For a non-PIS account, 0.5% or ₹100 per executed order for equity (whichever is lower). <br />
            For a PIS account, 0.5% or ₹200 per executed order for equity (whichever is lower). <br />
            ₹500 + GST as yearly account maintenance charges (AMC).
          </p>

          <h6 className="fw-bold">Account with debit balance</h6>
          <p>
            If the account is in debit balance, any order placed will be charged ₹40 per executed order instead of ₹20 per executed order.
          </p>

          <h6 className="fw-bold">Charges for Investor’s Protection Fund Trust (IPFT) by NSE</h6>
          <p>
            Equity and Futures - ₹10 per crore + GST of the traded value. <br />
            Options - ₹50 per crore + GST of the traded value (premium value). <br />
            Currency - ₹0.05 per lakh + GST of turnover for Futures and ₹2 per lakh + GST of premium for Options.
          </p>

          <h6 className="fw-bold">Margin Trading Facility (MTF)</h6>
          <p>
            MTF Interest: 0.04% per day (14% p.a) for funded amount. Interest is applied from T+1 day until MTF stocks are sold. <br />
            MTF Brokerage: 0.03% or ₹20/executed order, whichever is lower. <br />
            MTF pledge charges: ₹30 + GST per pledge and unpledge request per ISIN.
          </p>
        </div>

        {/* Right Column */}
        <div className="col-md-6">
          <h6 className="fw-bold">GST</h6>
          <p>
            Tax levied by the government on the services rendered. 18% of (brokerage + SEBI charges + transaction charges).
          </p>

          <h6 className="fw-bold">SEBI Charges</h6>
          <p>Charged at ₹10 per crore + GST by Securities and Exchange Board of India for regulating the markets.</p>

          <h6 className="fw-bold">DP (Depository participant) charges</h6>
          <p>
            ₹13.5 per scrip (₹5.5 CDSL fee + ₹5 Zerodha fee + ₹3 GST) is charged on the trading account ledger when stocks are sold, irrespective of quantity.
            <br /> Female demat account holders (as first holder) enjoy a discount of ₹0.25 per transaction on the CDSL fee.
            <br /> Debit transactions of mutual funds &amp; bonds get an additional discount of ₹0.25 on the CDSL fee.
          </p>

          <h6 className="fw-bold">Pledging charges</h6>
          <p>₹30 + GST per pledge request per ISIN.</p>

          <h6 className="fw-bold">AMC (Account maintenance charges)</h6>
          <p>
            For BSDA demat account: Zero charges if holding value is less than ₹4,00,000. <br />
            For non-BSDA demat accounts: ₹300/year + 18% GST charged quarterly (90 days).
          </p>

          <h6 className="fw-bold">Corporate action order charges</h6>
          <p>₹20 plus GST will be charged for OFS / buyback / takeover / delisting orders placed through Console.</p>

          <h6 className="fw-bold">Off-market transfer charges</h6>
          <p>₹25 per transaction.</p>

          <h6 className="fw-bold">Physical CMR request</h6>
          <p>First CMR request is free. ₹20 + ₹100 (courier charge) + 18% GST for subsequent requests.</p>

          <h6 className="fw-bold">Payment gateway charges</h6>
          <p>₹9 + GST (Not levied on transfers done via UPI).</p>

          <h6 className="fw-bold">Delayed Payment Charges</h6>
          <p>Interest is levied at 18% a year or 0.05% per day on the debit balance in your trading account.</p>

          <h6 className="fw-bold">Trading using 3-in-1 account with block functionality</h6>
          <p>
            Delivery &amp; MTF Brokerage: 0.5% per executed order. <br />
            Intraday Brokerage: 0.05% per executed order.
          </p>
        </div>
      </div>
      <div>
        <h2 className="text-muted">Disclaimer</h2>
        <p>For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.</p>
      </div>
    </div>
  );
}

export default ChargesExplained;
