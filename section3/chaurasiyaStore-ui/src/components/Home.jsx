import PageHeading from "./PageHeading";
import React from "react";
import ProductListing from "./ProductListing";
import products from "./data/products";
export default function Home(){
    return(
        <div className="home-container">
            <PageHeading title="Explore Chaurasiya Store stickers!!">
                 <p className="page-heading-paragraph">
                    Add a touch of creativity to your space with our wide range of fun and unique stickers. Perfect for any occasion!!
                </p>
            </PageHeading>
            <ProductListing products={products} />
        </div>
    );
}