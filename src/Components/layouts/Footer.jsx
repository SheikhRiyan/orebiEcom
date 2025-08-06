import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import { Link } from "react-router-dom";
import Image from "../Image";
import logo from "/src/assets/logo.png"

const Footer = () => {
  return (
    <>
      <div className="py-10 bg-[#F5F5F3]">
        <Container>
          <Flex className={'justify-between'}>
            <div className="">
              <h3>Menu</h3>
              <ul className="font-normal text-[14px] text-[#767676]">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626]">Home</li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626]">Shop</li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    About
                  </li>
                </Link>
                <Link to={"contact"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Contact
                  </li>
                </Link>
                <Link to={"journal"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Journal
                  </li>
                </Link>
              </ul>
            </div>
            <div className="">
              <h3>Shop</h3>
              <ul className="font-normal text-[14px] text-[#767676]">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Category 1
                  </li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Category 2
                  </li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Category 3
                  </li>
                </Link>
                <Link to={"contact"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Category 4
                  </li>
                </Link>
                <Link to={"journal"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Category 5
                  </li>
                </Link>
              </ul>
            </div>
            <div className="">
              <h3>Help</h3>
              <ul className="font-normal text-[14px] text-[#767676]">
                <Link to={"/"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Privacy Policy
                  </li>
                </Link>
                <Link to={"shop"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Terms & Conditions
                  </li>
                </Link>
                <Link to={"about"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Special E-shop
                  </li>
                </Link>
                <Link to={"contact"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Shipping
                  </li>
                </Link>
                <Link to={"journal"}>
                  <li className="hover:font-bold hover:text-[#262626]">
                    Secure Payments
                  </li>
                </Link>
              </ul>
            </div>
            <div className="pb-12 ">
             <div className="font-bold text-[16px]">
               <h3>(052) 611-5711</h3>
              <h3>company@domain.com</h3>
             </div>
              <p>575 Crescent Ave. Quakertown, PA 18951</p>
            </div>
            <div className="pb-20">
            <Image imgSrc={logo}/>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Footer;
