import React from 'react';

function LeftSection({ imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return ( 
        <div className="container mt-5">
            <div className="row align-items-center">
                {/* Left Image */}
                <div className="col-md-6 p-3 text-center">
                    <img src={imageURL} alt={productName} className="img-fluid" />
                </div>

                {/* Right Content */}
                <div className="col-md-6">
                    <h2 className="mb-3">{productName}</h2>
                    <p className="text-muted">{productDescription}</p>
                    
                    {/* Action Links */}
                    <div className="mt-3">
                        <a href={tryDemo} className="btn btn-primary me-3">Try Demo</a>
                        <a href={learnMore} className="btn btn-outline-secondary">Learn More</a>
                    </div>

                    {/* Store Badges */}
                    <div className="mt-4 d-flex">
                        <a href={googlePlay}>
                            <img src="media/Images/googlePlayBadge.svg" alt="Get it on Google Play" className="me-3" />
                        </a>
                        <a href={appStore}>
                            <img src="media/Images/appstoreBadge.svg" alt="Download on App Store" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
