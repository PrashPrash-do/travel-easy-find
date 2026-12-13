
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface TouristSpotProps {
  name: string;
  description: string;
  image: string;
  rating: number;
}

const TouristSpot = ({ name, description, image, rating }: TouristSpotProps) => {
  const [open, setOpen] = useState(false);
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      <div className="relative">
        <AspectRatio ratio={16 / 9}>
          <img 
            src={image} 
            alt={name} 
            className="object-cover w-full h-full" 
          />
        </AspectRatio>
        <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded-md text-xs font-medium flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3 h-3 text-yellow-500 mr-1"
          >
            <path
              fillRule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
              clipRule="evenodd"
            />
          </svg>
          {rating.toFixed(1)}
        </div>
      </div>
      <CardHeader>
        <CardTitle>{name}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      {open && <p className="px-6 pb-3 text-sm text-gray-600">Rated {rating.toFixed(1)} out of 5 (sample data). Use Short Distance below to estimate a ride to {name}.</p>}
      <CardFooter className="justify-end pb-4">
        <Button variant="outline" className="text-sm" onClick={() => setOpen(!open)}>{open ? "Hide details" : "More Details"}</Button>
      </CardFooter>
    </Card>
  );
};

const TouristSpots = () => {
  const spots = [
    {
      name: "Mountain Summit",
      description: "A breathtaking viewpoint offering panoramic vistas of the surrounding landscape and perfect for sunrise photos.",
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80",
      rating: 4.8
    },
    {
      name: "Riverside Trek",
      description: "A peaceful trail along the river with lush greenery and opportunities for wildlife spotting.",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=600&q=80",
      rating: 4.5
    },
    {
      name: "Ancient Mosque",
      description: "A historical architectural marvel showcasing intricate designs and cultural significance.",
      image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=600&q=80",
      rating: 4.7
    },
    {
      name: "Star Observatory",
      description: "The perfect location for stargazing, away from city lights with clear views of the night sky.",
      image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?auto=format&fit=crop&w=600&q=80",
      rating: 4.6
    },
  ];

  const [query, setQuery] = useState('');
  useEffect(() => {
    const onSearch = (e: Event) => setQuery((e as CustomEvent<string>).detail);
    window.addEventListener('spot-search', onSearch);
    return () => window.removeEventListener('spot-search', onSearch);
  }, []);
  const shown = spots.filter((s) => `${s.name} ${s.description}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <section className="py-16" id="destinations">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Must-Visit Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore these incredible locations during your stay
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {!shown.length && <p>No destinations match "{query}".</p>}
            {shown.map((spot, index) => (
              <TouristSpot
                key={index}
                name={spot.name}
                description={spot.description}
                image={spot.image}
                rating={spot.rating}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TouristSpots;
