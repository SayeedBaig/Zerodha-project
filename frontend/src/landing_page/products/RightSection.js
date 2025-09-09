import React from 'react';

function RightSection({ imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return ( 
        <div className="container mt-5">
            <div className="row align-items-center">

                {/* left Content */}
                <div className="col-md-6">
                    <h2 className="mb-3">{productName}</h2>
                    <p className="text-muted">{productDescription}</p>
                    
                    {/* Action Links */}
                    <div className="mt-3">
                        <a href={learnMore} className="btn btn-outline-secondary">Learn More</a>
                    </div>

                </div>
                  {/* right Image */}
                <div className="col-md-6 p-3 text-center">
                    <img src={imageURL} alt={productName} className="img-fluid" />
                </div>

            </div>
        </div>
    );
}

export default RightSection;
