import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import { PiNumberTwoBold } from "react-icons/pi";
import { FaTruck, FaUndoAlt } from "react-icons/fa";

const Terms = () => {
  return (
    <>
      <div className="p-5">
        <Container>
          <Flex
            className={"items-center justify-between text-[16px] text-terms"}
          >
            <div className="flex gap-x-2 items-center">
              <PiNumberTwoBold className="text-black" />
              Two years warranty
            </div>
            <div className="flex gap-x-2 items-center text-[16px] text-terms">
              <FaTruck className="text-black" />
              Free shipping
            </div>
            <div className="flex gap-x-2 items-center text-[16px] text-terms">
              <FaUndoAlt className="text-black" />
              Return policy in 30 days
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Terms;
