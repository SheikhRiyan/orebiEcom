import React from "react";
import Badge from "../Badge";
import Image from "../Image";
import productOne from "/src/assets/productOne.png";

const Product = () => {
  return (
    <>
      <div className="w-1/4 relative">
      <Image imgSrc={productOne} />
      <Badge badgeText={"New"} className={"absolute top-6 left-6"} />
      </div>
    </>
  );
};

export default Product;
