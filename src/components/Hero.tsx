
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from 'lucide-react';

const Hero = () => {
  const [searchDestination, setSearchDestination] = useState('');
  const [activeTab, setActiveTab] = useState('explore');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const short = activeTab === 'short-distance';
    if (!short) window.dispatchEvent(new CustomEvent('spot-search', { detail: searchDestination.trim() }));
    document.getElementById(short ? 'short-distance' : 'destinations')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="hero-pattern py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-teal-700 via-teal-600 to-navy-600 bg-clip-text text-transparent animate-fade-in">
            Travel Smarter, Journey Better
          </h1>
          <p className="text-lg mb-8 text-gray-700 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Find the perfect transportation for your adventures and discover amazing places with our simple booking platform.
          </p>
          
          <div className="bg-white p-6 rounded-xl shadow-lg animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <Tabs defaultValue="explore" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="explore" className="text-base">Explore Places</TabsTrigger>
                <TabsTrigger value="short-distance" className="text-base">Short Distance</TabsTrigger>
              </TabsList>
              
              <TabsContent value="explore" className="mt-0">
                <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <Input 
                      placeholder="Where would you like to go?" 
                      className="pl-10 py-6 text-base"
                      value={searchDestination}
                      onChange={(e) => setSearchDestination(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="bg-teal-600 hover:bg-teal-700 py-6 px-8 text-base">
                    Search
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="short-distance" className="mt-0">
                <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  <div className="relative md:col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <Input 
                      placeholder="Origin" 
                      className="pl-10 py-6 text-base"
                    />
                  </div>
                  <div className="relative md:col-span-2">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <Input 
                      placeholder="Destination" 
                      className="pl-10 py-6 text-base"
                    />
                  </div>
                  <Button type="submit" className="bg-teal-600 hover:bg-teal-700 py-6 text-base">
                    Calculate
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </div>
          
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-teal-500"></div>
              <span>100+ Cities</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-coral-500"></div>
              <span>1000+ Vehicles</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-navy-500"></div>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
