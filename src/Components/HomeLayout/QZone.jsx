import React from "react";
import classroom from "../../assets/class.png";
import swimmingpool from "../../assets/swimming.png";
import playGround from "../../assets/playground.png";

const QZone = () => {
  return (
    <div className="bg-base-200 p-5">
      <h2 className="font-bold mb-5">Q-Zone</h2>
      <div className="space-y-5 p-4">
        <img src={classroom} alt="" />
        <img src={swimmingpool} alt="" />
        <img src={playGround} alt="" />
      </div>
    </div>
  );
};

export default QZone;
