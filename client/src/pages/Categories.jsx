
import React from "react";
import Skincare from "../components/Skincare";
import Bodycare from "../components/Bodycare";
import Haircare from "../components/Haircare";
import Perfumes from "../components/Perfumes";

const Categories = () => {
  return (
    <div>
      <section id="skincare" className="scroll-mt-24">
        <Skincare />
      </section>

      <section id="bodycare" className="scroll-mt-24">
        <Bodycare />
      </section>

      <section id="haircare" className="scroll-mt-24">
        <Haircare />
      </section>

      <section id="perfumes" className="scroll-mt-24">
        <Perfumes />
      </section>
    </div>
  );
};

export default Categories;

