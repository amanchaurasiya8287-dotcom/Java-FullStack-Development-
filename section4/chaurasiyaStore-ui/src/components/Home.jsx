import PageHeading from "./PageHeading";
import React from "react";
import ProductListing from "./ProductListing";
import products from "./data/products";
import StoreButton from "./StoreButton";
import BootstrapButton from "./bootstrap";
export default function Home(){
    const isActive=Math.random()>0.5;
    const h1Styling={
    textAlign: "center",
    color: isActive?"rgb(8, 169, 56)":"brown",
}

    return(
        <>
        {/* <h1 className={`my-heading ${isActive?"primary-color":"secondary-color"}`}>Demo of Global CSS scope from Home</h1> */}
        {/* <h1 style={h1Styling}>Demo of Global CSS scope from Home</h1> */}
        {/* <h1 className="footer-h1">Demo of Global CSS scope from Home</h1> */}
        {/* <StoreButton>Home Submit</StoreButton> */}
        <div className="home-container">
            <div className="container col-6">
                <BootstrapButton text="submit" type="primary"/>
                <BootstrapButton text="save" type="secondary"/>
                <BootstrapButton text="Okay" type="success"/>
                <BootstrapButton text="cancel" type="danger"/>
                <BootstrapButton text="Delete" type="warning"/>
                <BootstrapButton text="Link" type="link"/>
                
            </div>
            <div className="d-grid gap-2 col-8 mx-auto">
                <div className="alert alert-primary text-center" role="alert">
                    Asimple primary alert -check it out!
                </div>
                <div className="alert alert-secondary text-center" role="alert">
                    Asimple secondary alert -check it out!
                </div>
                <div className="alert alert-danger text-center" role="alert">
                    Asimple danger alert -check it out!
                </div>
                <div className="alert alert-success text-center" role="alert">
                    Asimple primary success -check it out!
                </div>                
                <div className="alert alert-warning alert-dismissible fade show text-center" role="alert">
                    <strong>Warning! </strong> This is warning alert!
                    <button type="button"
                    className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            </div>
            {/* <button  className="btn btn-succ ess">Submit</button> */}
            
            <PageHeading title="Explore Chaurasiya Store stickers!!">
                 <p className="page-heading-paragraph">
                    Add a touch of creativity to your space with our wide range of fun and unique stickers. Perfect for any occasion!!
                </p>
            </PageHeading>
            <ProductListing products={products} />
        </div>
        </>
        
    );
}