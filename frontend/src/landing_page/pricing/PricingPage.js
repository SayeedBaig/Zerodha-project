import React from 'react';
import Hero from './Hero';
import Brokerage from './Brokerage';
import OpenAccount from "../OpenAccount"
import Charges from './addpricing';
import ChargesExplained from './ChargesExp';
function Pricing() {
    return ( 
        <>
        <Hero/>
        {/* <OpenAccount/> */}
        <Brokerage/>
        <Charges/>
        <ChargesExplained/>
        </>
     );
}

export default Pricing;