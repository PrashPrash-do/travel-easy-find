
import React from 'react';
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="border-b border-border sticky top-0 bg-background z-10">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold">T</div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-navy-600 bg-clip-text text-transparent">TravelNest</h1>
        </div>
        <nav className="hidden md:flex gap-6 items-center">
          <a href="/" className="text-sm font-medium hover:text-teal-600 transition-colors">Home</a>
          <a href="#destinations" className="text-sm font-medium hover:text-teal-600 transition-colors">Destinations</a>
          <a href="#short-distance" className="text-sm font-medium hover:text-teal-600 transition-colors">Short Distance</a>
          <Button variant="outline" className="text-sm">Sign In</Button>
          <Button className="text-sm bg-teal-600 hover:bg-teal-700">Sign Up</Button>
        </nav>
        <Button variant="ghost" className="md:hidden">Menu</Button>
      </div>
    </header>
  );
};

export default Header;
