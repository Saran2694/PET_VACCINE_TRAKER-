import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { getCurrentUser, updateUser } from "@/lib/storage";
import { vaccineDatabase, calculateNextDate, getVaccineStatus } from "@/lib/vaccination";
import { toast } from "sonner";
import type { Vaccination } from "@/lib/storage";

const VaccinationSchedule = () => {
  const navigate = useNavigate();
  const [petType, setPetType] = useState<string>("");
  const [breed, setBreed] = useState<string>("");
  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const type = sessionStorage.getItem('selectedPetType');
    const selectedBreed = sessionStorage.getItem('selectedBreed');
    
    if (!type || !selectedBreed) {
      navigate("/pet-selection");
      return;
    }

    setPetType(type);
    setBreed(selectedBreed);

    const vaccines = vaccineDatabase[type] || [];
    const initialVaccinations: Vaccination[] = vaccines.map(v => ({
      name: v.name,
      description: v.description,
      dateTaken: "",
      nextDate: "",
      completed: false
    }));
    setVaccinations(initialVaccinations);
  }, [navigate]);

  useEffect(() => {
    const completed = vaccinations.filter(v => v.completed).length;
    setProgress(vaccinations.length > 0 ? (completed / vaccinations.length) * 100 : 0);
  }, [vaccinations]);

  const handleDateChange = (index: number, date: string) => {
    const updated = [...vaccinations];
    updated[index].dateTaken = date;
    updated[index].nextDate = calculateNextDate(updated[index].name, date, petType);
    updated[index].completed = true;
    setVaccinations(updated);
  };

  const handleToggleComplete = (index: number) => {
    const updated = [...vaccinations];
    updated[index].completed = !updated[index].completed;
    if (!updated[index].completed) {
      updated[index].dateTaken = "";
      updated[index].nextDate = "";
    }
    setVaccinations(updated);
  };

  const handleSaveAndContinue = () => {
    const user = getCurrentUser();
    if (!user) {
      toast.error("Please login first");
      navigate("/");
      return;
    }

    const newPet = {
      type: petType,
      breed: breed,
      vaccinations: vaccinations
    };

    user.pets.push(newPet);
    updateUser(user);
    
    toast.success("Vaccination schedule saved! 🎉");
    navigate("/dashboard");
  };

  const getStatusBadge = (vaccination: Vaccination) => {
    if (!vaccination.completed) {
      return <Badge variant="outline">Pending</Badge>;
    }
    const status = getVaccineStatus(vaccination.nextDate);
    if (status === 'overdue') {
      return <Badge variant="destructive">Overdue</Badge>;
    }
    if (status === 'upcoming') {
      return <Badge className="bg-warning text-warning-foreground">Due Soon</Badge>;
    }
    return <Badge className="bg-success text-success-foreground">Completed</Badge>;
  };

  return (
    <div className="min-h-screen gradient-cool">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <Button
            variant="outline"
            onClick={() => navigate("/breed-selection")}
            className="glass-card hover:shadow-glow transition-smooth"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>

        <div className="text-center mb-8 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            💉 Vaccination Schedule
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            {petType} - {breed}
          </p>
          
          {/* Progress Bar */}
          <div className="glass-card p-4 max-w-md mx-auto">
            <div className="flex justify-between text-sm mb-2">
              <span className="font-semibold">Progress</span>
              <span className="font-semibold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className="gradient-success h-full transition-all duration-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          {vaccinations.map((vaccination, index) => (
            <div
              key={vaccination.name}
              className="glass-card p-6 animate-slide-up hover:shadow-glow transition-smooth"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <button
                      onClick={() => handleToggleComplete(index)}
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-smooth ${
                        vaccination.completed
                          ? 'bg-success border-success text-white'
                          : 'border-muted-foreground hover:border-primary'
                      }`}
                    >
                      {vaccination.completed && <Check className="w-5 h-5" />}
                    </button>
                    <h3 className="text-xl font-bold text-foreground">
                      {vaccination.name}
                    </h3>
                    {getStatusBadge(vaccination)}
                  </div>
                  <p className="text-sm text-muted-foreground ml-11">
                    {vaccination.description}
                  </p>
                </div>
              </div>

              {vaccination.completed && (
                <div className="grid md:grid-cols-2 gap-4 ml-11">
                  <div>
                    <Label htmlFor={`date-${index}`} className="text-sm font-semibold">
                      Date Taken
                    </Label>
                    <Input
                      id={`date-${index}`}
                      type="date"
                      value={vaccination.dateTaken}
                      onChange={(e) => handleDateChange(index, e.target.value)}
                      className="mt-1"
                      max={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  {vaccination.nextDate && (
                    <div>
                      <Label className="text-sm font-semibold">Next Due Date</Label>
                      <div className="mt-1 p-2 bg-accent/20 rounded-lg text-center font-semibold text-primary">
                        {vaccination.nextDate}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="sticky bottom-6 text-center animate-slide-up">
          <Button
            onClick={handleSaveAndContinue}
            size="lg"
            className="gradient-primary hover:shadow-glow transition-smooth text-white px-8"
          >
            Go to Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VaccinationSchedule;
