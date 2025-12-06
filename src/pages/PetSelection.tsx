import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import fishImage from "@/assets/fish-pet.jpg";

const petTypes = [
  { name: "Dog", emoji: "🐶", bg: "https://images.unsplash.com/photo-1558788353-f76d92427f16" },
  { name: "Cat", emoji: "🐱", bg: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba" },
  { name: "Bird", emoji: "🦜", bg: "https://images.unsplash.com/photo-1552728089-57bdde30beb3" },
  { name: "Rabbit", emoji: "🐰", bg: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308" },
  { name: "Fish", emoji: "🐠", bg: fishImage },
  { name: "Turtle", emoji: "🐢", bg: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f" },
  { name: "Hamster", emoji: "🐹", bg: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca" },
  { name: "Horse", emoji: "🐴", bg: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a" }
];

const PetSelection = () => {
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState<string | null>(null);

  const handlePetSelect = (petName: string) => {
    setSelectedPet(petName);
    sessionStorage.setItem('selectedPetType', petName);
    toast.success(`${petName} selected! 🐾`);
    setTimeout(() => {
      navigate("/breed-selection");
    }, 500);
  };

  return (
    <div className="min-h-screen gradient-cool">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="glass-card hover:shadow-glow transition-smooth"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Select Your Pet Type 🐾
          </h1>
          <p className="text-lg text-muted-foreground">
            Choose the type of pet you want to track
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {petTypes.map((pet, index) => (
            <div
              key={pet.name}
              onClick={() => handlePetSelect(pet.name)}
              className="group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative glass-card overflow-hidden h-48 hover:scale-105 hover:shadow-glow transition-smooth">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${pet.bg})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-6xl mb-2 group-hover:scale-125 transition-smooth">
                    {pet.emoji}
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                    {pet.name}
                  </h3>
                </div>
                {selectedPet === pet.name && (
                  <div className="absolute top-2 right-2 text-3xl animate-bounce">
                    ✓
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PetSelection;
