import { Link, Links } from "react-router-dom";
import Container from "../Container";
import Flex from "../Flex";
import Image from "/src/Components/Image";
import Logo from "/src/assets/logo.png";
import { HiBars3BottomLeft } from "react-icons/hi2";
import { CiSearch } from "react-icons/ci";
import { FaUser, FaCaretDown, FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <>
      <div className="py-8">
        <Container>
          <Flex>
            <div className="">
              <Link to={"/"}>
                <Image imgSrc={Logo} />
              </Link>
            </div>
            <div className="m-auto">
              <ul className="flex gap-x-5 font-normal text-[14px] text-[#767676]">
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
          </Flex>
        </Container>
      </div>

      <div className="bg-[#F5F5F3] py-5">
        <Container>
          <Flex className={"justify-between"}>
            <div className="flex items-center gap-x-3 text-[14px] text-[#262626]">
              <HiBars3BottomLeft />
              <h3>Shop by Category</h3>
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search Products"
                className="p-[20px] bg-white w-[550px] border-none outline-none"
              />
              <CiSearch className="absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
            <div className="flex gap-x-3">
              <div className="flex gap-1">
                <FaUser />
                <FaCaretDown />
              </div>
              <FaShoppingCart />
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Header;
