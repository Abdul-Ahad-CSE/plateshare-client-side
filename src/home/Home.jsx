import React from "react";
import Heroslider from "../components/Heroslider";
import FeaturedFoods from "../pages/FeaturedFoods";
import { useLoaderData } from "react-router";
import ShareFoodSection from "../components/ShareFoodSection";
import HowItWorksSection from "../components/HowItWorksSection";
import OurMissionSection from "../components/OurMissionSection";

export default function Home() {
  const FeaturedFoodsData = useLoaderData();

  const getQuantityNumber = (quantity) => {
    if (!quantity || typeof quantity !== "string") return 0;
    const match = quantity.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  };

  const sortedFoods = [...(FeaturedFoodsData || [])].sort((a, b) => {
    return getQuantityNumber(b.quantity) - getQuantityNumber(a.quantity);
  });

  const FeaturedFoodsDataTop6 = sortedFoods.slice(0, 6);

  //console.log(FeaturedFoodsData);
  return (
    <div>
      <Heroslider></Heroslider>
      <div className="w-full min-h-screen p-6 md:p-10  bg-[radial-gradient(circle_at_20%_80%,rgba(255,182,153,0.3)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,244,214,0.5)_0%,transparent_50%),radial-gradient(circle_at_40%_40%,rgba(255,182,153,0.1)_0%,transparent_50%)]">
        <h1 className="text-3xl text-black text-center md:text-4xl font-bold  mb-6">
          Featured Foods
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FeaturedFoodsDataTop6.map((FeaturedFoodData) => (
            <FeaturedFoods
              key={FeaturedFoodsData._id}
              FeaturedFoodData={FeaturedFoodData}
            ></FeaturedFoods>
          ))}
        </div>
      </div>
      <ShareFoodSection></ShareFoodSection>

      <div id="process">
        <HowItWorksSection></HowItWorksSection>
      </div>

      <div id="mission">
        <OurMissionSection></OurMissionSection>
      </div>
    </div>
  );
}
