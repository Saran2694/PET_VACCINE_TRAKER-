import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { breedDatabase } from "@/lib/breeds";
import { toast } from "sonner";

const BreedSelection = () => {
  const navigate = useNavigate();
  const [petType, setPetType] = useState<string>("");
  const [selectedBreed, setSelectedBreed] = useState<string | null>(null);
  const [breeds, setBreeds] = useState<string[]>([]);

  useEffect(() => {
    const type = sessionStorage.getItem('selectedPetType');
    if (!type) {
      navigate("/pet-selection");
      return;
    }
    setPetType(type);
    setBreeds(breedDatabase[type] || []);
  }, [navigate]);

  const handleBreedSelect = (breed: string) => {
    setSelectedBreed(breed);
    toast.success(`${breed} selected! 🐾`);
  };

  const handleNext = () => {
    if (selectedBreed) {
      sessionStorage.setItem('selectedBreed', selectedBreed);
      navigate("/vaccination-schedule");
    }
  };

  const getPetEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      Dog: "🐶", Cat: "🐱", Bird: "🦜", Rabbit: "🐰",
      Fish: "🐠", Turtle: "🐢", Hamster: "🐹", Horse: "🐴"
    };
    return emojis[type] || "🐾";
  };

  return (
    <div className="min-h-screen gradient-warm">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/pet-selection")}
            className="glass-card hover:shadow-glow transition-smooth"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        <div className="text-center mb-12 animate-slide-up">
          <div className="text-6xl mb-4">{getPetEmoji(petType)}</div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Select Your {petType} Breed
          </h1>
          <p className="text-lg text-muted-foreground">
            Choose the specific breed to get personalized vaccination schedule
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
          {breeds.map((breed, index) => (
            <div
              key={breed}
              onClick={() => handleBreedSelect(breed)}
              className={`group cursor-pointer glass-card p-6 text-center hover:scale-105 hover:shadow-glow transition-smooth animate-slide-up ${
                selectedBreed === breed ? 'ring-4 ring-primary shadow-glow' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl mb-3">{getPetEmoji(petType)}</div>
              <h3 className="text-lg font-semibold text-foreground">
                {breed}
              </h3>
              {selectedBreed === breed && (
                <div className="mt-2 text-2xl animate-bounce">
                  ✓
                </div>
              )}
            </div>
          ))}
        </div>

        {selectedBreed && (
          <div className="text-center animate-slide-up">
            <Button
              onClick={handleNext}
              size="lg"
              className="gradient-primary hover:shadow-glow transition-smooth text-white px-8"
            >
              Next - Set Vaccination Schedule
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BreedSelection;
