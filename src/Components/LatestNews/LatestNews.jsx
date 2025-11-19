import MarqueeModule from "react-fast-marquee";
const Marquee = MarqueeModule.default || MarqueeModule;

export default function LatestNews() {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3">
      <p className="text-base-100 bg-secondary px-3 py-2">Latest</p>
      <Marquee className="flex gap-5" pauseOnHover={true} speed={60}>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, atque.
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, atque.
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, atque.
        </p>
        <p className="font-bold">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat, atque.
        </p>
      </Marquee>
    </div>
  );
}

