import React, { Children } from "react";

const Button = ({ Children, className }) => {
  return <div className={`${className}`}>{Children}</div>;
};

export default Button;
