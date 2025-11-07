import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

interface IProps {
  children: React.ReactNode;
}

const CommonLayout = ({ children }: IProps) => {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
};

export default CommonLayout;
