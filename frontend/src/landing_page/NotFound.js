import React from 'react';

function NotFound() {
    return ( 
       <div className='container'>
         <div className='row text-center'>
            <img src='media/Images/homeHero.png' alt='Hero Image' className='mb-5'/>
            <h1 className='mt-5'>404 Page Not Found</h1>
         <p>Sorry, the page you are looking for does not exist.</p>
         </div>
       </div>
     );
}

export default NotFound;