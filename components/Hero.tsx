import { MessageCircle } from "lucide-react";
import AnimatedLink from "./AnimatedLink";
import AnimatedCard from "./AnimatedCard";

export default function Hero() {
  const isAuth = false;

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen px-6 sm:px-10 lg:px-20">
      <div className="min-h-screen h-full flex flex-col items-center justify-center w-full lg:w-1/2 space-y-10 pb-20">
        <h2 className="text-5xl md:text-6xl font-bold text-center max-w-md"><span className="text-orange-500">Con</span><span className="text-orange-400">ne</span><span className="text-orange-300">ct</span> with your circle.</h2>
        <p className="text-lg font-medium text-center">Connect instantly. Chat in real time with anyone, anywhere.</p>
        <AnimatedLink
          href={isAuth ? "/chat" : "/login"}
          className="flex items-center justify-center gap-2 text-white border bg-orange-600 border-orange-600 rounded-full py-2 px-6 hover:bg-orange-500 hover:border-orange-500 duration-300"
        >
          Chat Now
          <MessageCircle className="w-5 h-5" />
        </AnimatedLink>
      </div>

      <div className="h-full flex lg:w-1/2 items-center justify-center pb-20">
        <AnimatedCard />
        {/* add emojis around card */}
      </div>
    </div>
  )
}