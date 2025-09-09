import React from 'react';

function Team() {
    return ( 
       <div className='container'>
            <div className='row p-3 mt-5  border-top'>
                <h1 className='mt-5  text-center'>Developer</h1>
            </div>

            <div className='row p-3  text-muted fs-6' style={{lineHeight:"1.9",fontSize:"1.3em"}}>
                <div className='col-6 p-5 text-center' >
                    <img src='media/Images/myphoto.jpg' style={{borderRadius:"100%", width:"60%"}}/>
                    <h4 className='mt-6'>Sayeed Baig</h4>
                    <h6>student at RV</h6>
                </div>
                <div className='col-6 p-3 mt-5'>
                    <p>I’m Sayeed Baig, a 3rd-year Computer Science Engineering student  This Zerodha project reflects my focus on combining software development with real-world applications in trading and investments.</p>

                    <p>Through this work, I aim to enhance my skills in full-stack development and create impactful solutions.</p>

                    <p >Connect on <a href='' style={{textDecoration:"none"}}>HomePage / </a><a href='' style={{textDecoration:"none"}}> TradingQnA / </a><a href='' style={{textDecoration:"none"}}>Twitter</a></p>
                </div>

            </div>
        </div>
     );
}

export default Team;