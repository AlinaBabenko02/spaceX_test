import type React from "react";
import type { ReactNode } from "react";
import { StarryBackground } from "../starry-background/StarryBackground";
import { Menu } from "./Menu";

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => (
  <div className="relative flex flex-col text-indigo-950">
    <StarryBackground />
    <div className="absolute right-4 top-4 z-2">
      <Menu />
    </div>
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
