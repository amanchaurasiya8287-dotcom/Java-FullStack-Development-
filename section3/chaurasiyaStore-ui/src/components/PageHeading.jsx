import React from "react";
import PageTitle from "./PageTitle";

export default function PageHeading({title,children}){
    return(
        <div className="page-heading-title">
          <PageTitle title={title} />
          {children}
        </div>
    );
}