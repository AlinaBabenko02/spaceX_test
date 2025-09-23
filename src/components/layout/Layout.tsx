import type React from "react";
import type { ReactNode } from "react";
import { StarryBackground } from "../starry-background/StarryBackground";

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div className="flex flex-col text-indigo-950">
    <StarryBackground />
    <div className="relative flex justify-center h-28 my-4">
      <img
        src="images/logo.png"
        alt="SpaceX"
        height={100}
        className="absolute h-28"
      />
    </div>
    <div className="bg-white rounded w-[75vw] h-[75vh] mx-auto p-4">
      {children}
    </div>
  </div>
);
