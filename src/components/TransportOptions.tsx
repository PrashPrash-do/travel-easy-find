
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Bus, Train, Clock, Map } from "lucide-react";
import { toast } from "sonner";
import { addBooking } from "@/bookings";
import { Button } from "@/components/ui/button";

interface TransportOptionProps {
  type: 'car' | 'bus' | 'train';
  name: string;
  price: number;
  time: string;
  distance: string;
}

const transportIcons = {
  car: Car,
  bus: Bus,
  train: Train
};

const TransportOption = ({ type, name, price, time, distance }: TransportOptionProps) => {
  const Icon = transportIcons[type];
  
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              type === 'car' ? 'bg-teal-100 text-teal-600' : 
              type === 'bus' ? 'bg-navy-100 text-navy-600' : 
              'bg-coral-100 text-coral-600'
            }`}>
              <Icon size={20} />
            </div>
            <div>
              <CardTitle className="text-lg">{name}</CardTitle>
              <CardDescription>Best {type === 'car' ? 'comfort' : type === 'bus' ? 'value' : 'speed'}</CardDescription>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold">₹{price}</div>
            <div className="text-sm text-muted-foreground">per person</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-4">
        <div className="flex justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock size={14} />
            <span>{time}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Map size={14} />
            <span>{distance}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={() => { addBooking(name, price); toast.success(`${name} booked (demo)`); }} className="w-full bg-teal-600 hover:bg-teal-700">Book Now</Button>
      </CardFooter>
    </Card>
  );
};

const TransportOptions = () => {
  return (
    <section className="py-16 bg-gray-50" id="transport">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Transport Options</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Choose from a variety of transportation options to suit your travel needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TransportOption 
              type="car" 
              name="Private Car" 
              price={450} 
              time="1h 15m" 
              distance="45 km"
            />
            <TransportOption 
              type="bus" 
              name="Express Bus" 
              price={150} 
              time="1h 45m" 
              distance="45 km"
            />
            <TransportOption 
              type="train" 
              name="Fast Train" 
              price={250} 
              time="55m" 
              distance="45 km"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransportOptions;
