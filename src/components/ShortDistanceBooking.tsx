
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Car, Bus, Truck } from "lucide-react";
import { toast } from "sonner";
import { addBooking } from "@/bookings";

const ShortDistanceBooking = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [distance, setDistance] = useState(0);
  const [vehicleType, setVehicleType] = useState('car');
  const [fare, setFare] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);
  
  const vehicleRates = {
    car: 2.5,
    suv: 3.5,
    van: 4.0
  };
  
  const calculateFare = () => {
    if (!origin || !destination) {
      toast.error("Please enter both origin and destination");
      return;
    }
    
    // Simulate distance calculation - in a real app this would use Maps API
    const simulatedDistance = ([...(origin + destination).toLowerCase()].reduce((n, ch) => n + ch.charCodeAt(0), 0) % 15) + 5;
    setDistance(simulatedDistance);
    
    // Calculate fare based on distance and vehicle type
    const rate = vehicleType === 'car' ? vehicleRates.car : 
                 vehicleType === 'suv' ? vehicleRates.suv : 
                 vehicleRates.van;
                 
    const calculatedFare = simulatedDistance * rate;
    setFare(parseFloat(calculatedFare.toFixed(2)));
    setIsCalculated(true);
    
    toast.success("Fare calculated successfully!");
  };
  
  const handleBooking = () => {
    addBooking(`${origin} to ${destination} (${vehicleType})`, fare + (vehicleType === 'car' ? 50 : vehicleType === 'suv' ? 80 : 100));
    toast.success("Demo booking saved under My Bookings.");
    // Reset form
    setOrigin('');
    setDestination('');
    setVehicleType('car');
    setIsCalculated(false);
  };
  
  return (
    <section className="py-16 bg-gray-50" id="short-distance">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Short Distance Booking</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Need a quick ride to the airport or around the city? Book a vehicle in just a few steps.
            </p>
          </div>
          
          <Card className="bg-white shadow-lg">
            <CardHeader>
              <CardTitle>Book Your Ride</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="origin" className="block text-sm font-medium mb-1">Origin</label>
                    <Input 
                      id="origin"
                      placeholder="Enter pickup location"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="destination" className="block text-sm font-medium mb-1">Destination</label>
                    <Input 
                      id="destination"
                      placeholder="Enter drop-off location"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="vehicle" className="block text-sm font-medium mb-1">Vehicle Type</label>
                    <Select value={vehicleType} onValueChange={setVehicleType}>
                      <SelectTrigger id="vehicle">
                        <SelectValue placeholder="Select vehicle type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="car" className="flex items-center">
                          <span className="flex items-center">
                            <Car className="mr-2" size={16} />
                            Car (₹{vehicleRates.car}/km)
                          </span>
                        </SelectItem>
                        <SelectItem value="suv">
                          <span className="flex items-center">
                            <Car className="mr-2" size={16} />
                            SUV (₹{vehicleRates.suv}/km)
                          </span>
                        </SelectItem>
                        <SelectItem value="van">
                          <span className="flex items-center">
                            <Truck className="mr-2" size={16} />
                            Van (₹{vehicleRates.van}/km)
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Button 
                    className="w-full bg-teal-600 hover:bg-teal-700" 
                    onClick={calculateFare}
                  >
                    Calculate Fare
                  </Button>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-6 flex flex-col">
                  <h3 className="font-semibold text-lg mb-4">Fare Estimate (demo)</h3>
                  
                  {isCalculated ? (
                    <>
                      <div className="flex justify-between py-2 border-b">
                        <span>Distance</span>
                        <span className="font-medium">{distance} km</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span>Base Fare</span>
                        <span className="font-medium">₹{(vehicleType === 'car' ? 50 : vehicleType === 'suv' ? 80 : 100).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span>Distance Charge</span>
                        <span className="font-medium">₹{fare.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between py-2 mt-2 font-bold">
                        <span>Total Fare</span>
                        <span>₹{(fare + (vehicleType === 'car' ? 50 : vehicleType === 'suv' ? 80 : 100)).toFixed(2)}</span>
                      </div>
                      
                      <Button 
                        className="mt-6 bg-teal-600 hover:bg-teal-700"
                        onClick={handleBooking}
                      >
                        Confirm Booking
                      </Button>
                    </>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-gray-500 text-center">
                      <p>Enter your locations above and click "Calculate Fare" to see pricing details</p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ShortDistanceBooking;
