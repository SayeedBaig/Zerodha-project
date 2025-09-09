import React from 'react';

function OpenAccount() {
    return ( 
       <div className='container'>
         <div className='row text-center'>
            {/* <img src='media/Images/homeHero.png' alt='Hero Image' className='mb-5'/> */}
            <h1 className='mt-5'>Open a Zerodha account</h1>
         <p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
         <button className='p-3 btn btn-primary fs-5 mb-5' style={{width:"30%",margin:"0 auto"}}>Signup now</button>
         </div>
       </div>
     );
}

export default OpenAccount;