import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import Image from "../Image";
import adsOne from "/src/assets/adsOne.png";
import adsTwo from "/src/assets/adsTwo.png";
import adsThree from "/src/assets/adsThree.png";

const Sales = () => {
  return (
    <>
      <div className="pt-[170px] pb-[140px]">
        <Container>
          <Flex className={"gap-x-7.5 items-start"}>
            <div className="w-1/2">
              <Image imgSrc={adsOne} className={"w-full"} />
            </div>
            <div className="w-1/2">
              <Image imgSrc={adsTwo} className={"pb-7.5 w-full"} />
              <Image imgSrc={adsThree} className={"w-full"}/>
            </div>
          </Flex>
        </Container>
      </div>
    </>
  );
};

export default Sales;
