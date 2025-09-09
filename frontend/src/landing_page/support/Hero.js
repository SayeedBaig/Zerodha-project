import React from 'react';

function Hero() {
    return ( 
       <section className='container-fluid' id='supportHero'>
        <div className='p-5 mt-5 ' id='supportWrapper'>
           <h3> Support Portal</h3>
           <a href=''>Track Ticket</a>
        </div>

        <div className=' row p-5  m-5' >
            <div className='col-6 p-5 '>
                <h1 className='fs-3'> Search for an answer or browse help topics to create a ticket</h1>
                <input placeholder='Eg: how do i activate F&O'/><br/>
                <a href=''>Track account Opening</a> &nbsp;&nbsp;
                <a href=''>Track segment activation</a>&nbsp;&nbsp;
                <a href=''>Intraday Margins</a>&nbsp;&nbsp;
                <a href=''>Kite user manual</a>&nbsp;&nbsp;
            </div>
             <div className='col-6 p-5'>
                <h1>Featured</h1>
                <ol>
                    <li><a href=''>Current Takrovers and Delisting- september 2025</a></li>
                    <li className='mt-2'><a href=''>latest Intraday leverages-MIS & CO</a></li>
                </ol>
                
                
             </div>
        </div>

       </section>
     );
}

export default Hero;