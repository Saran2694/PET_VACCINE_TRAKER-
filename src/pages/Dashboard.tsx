import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Bell, LogOut } from "lucide-react";
import { getCurrentUser, logout } from "@/lib/storage";
import { getDaysUntil, getVaccineStatus } from "@/lib/vaccination";
import { toast } from "sonner";
import type { User, Pet } from "@/lib/storage";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate("/");
      return;
    }
    setUser(currentUser);
    checkReminders(currentUser);
  }, [navigate]);

  // Refresh user data when component becomes visible (e.g., after editing)
  useEffect(() => {
    const handleFocus = () => {
      const currentUser = getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
    };
    
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const checkReminders = (currentUser: User) => {
    let remindersCount = 0;
    currentUser.pets.forEach(pet => {
      pet.vaccinations.forEach(vac => {
        if (vac.completed && vac.nextDate) {
          const daysLeft = getDaysUntil(vac.nextDate);
          if (daysLeft <= 7 && daysLeft >= 0) {
            remindersCount++;
          }
        }
      });
    });
    
    if (remindersCount > 0) {
      setTimeout(() => {
        toast.info(
          `📱 SMS Reminder to ${currentUser.mobile}: You have ${remindersCount} vaccination(s) due within 7 days!`,
          { duration: 5000 }
        );
      }, 1000);
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleAddPet = () => {
    navigate("/pet-selection");
  };

  const getCompletionPercentage = (pet: Pet) => {
    const completed = pet.vaccinations.filter(v => v.completed).length;
    return pet.vaccinations.length > 0 ? (completed / pet.vaccinations.length) * 100 : 0;
  };

  const getNextVaccination = (pet: Pet) => {
    const upcoming = pet.vaccinations
      .filter(v => v.completed && v.nextDate)
      .sort((a, b) => new Date(a.nextDate).getTime() - new Date(b.nextDate).getTime());
    return upcoming[0] || null;
  };

  const getPetEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      Dog: "🐶", Cat: "🐱", Bird: "🦜", Rabbit: "🐰",
      Fish: "🐠", Turtle: "🐢", Hamster: "🐹", Horse: "🐴"
    };
    return emojis[type] || "🐾";
  };

  if (!user) return null;

  return (
    <div className="min-h-screen gradient-warm">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="animate-slide-up">
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
              Welcome, {user.username}! 🐾
            </h1>
            <p className="text-muted-foreground">
              Manage your pets' vaccination schedules
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="glass-card animate-pulse-glow"
            >
              <Bell className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              onClick={handleLogout}
              className="glass-card hover:shadow-glow transition-smooth"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Pets Grid */}
        {user.pets.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {user.pets.map((pet, index) => {
              const completion = getCompletionPercentage(pet);
              const nextVac = getNextVaccination(pet);
              const status = nextVac ? getVaccineStatus(nextVac.nextDate) : null;

              return (
                <div
                  key={index}
                  onClick={() => navigate(`/pet/${index}/vaccinations`)}
                  className="glass-card p-6 animate-slide-up hover:shadow-glow transition-smooth cursor-pointer hover:scale-105"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-5xl">{getPetEmoji(pet.type)}</div>
                    {status && (
                      <Badge
                        variant={
                          status === 'overdue' ? 'destructive' :
                          status === 'upcoming' ? 'default' : 'outline'
                        }
                        className={
                          status === 'upcoming' ? 'bg-warning text-warning-foreground' :
                          status === 'completed' ? 'bg-success text-success-foreground' : ''
                        }
                      >
                        {status === 'overdue' ? 'Overdue' :
                         status === 'upcoming' ? 'Due Soon' : 'Up to Date'}
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    {pet.type}
                  </h3>
                  <p className="text-muted-foreground mb-4">{pet.breed}</p>

                  {/* Progress Circle */}
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative w-32 h-32">
                      <svg className="w-32 h-32 transform -rotate-90">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          className="text-muted"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="currentColor"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={`${2 * Math.PI * 56}`}
                          strokeDashoffset={`${2 * Math.PI * 56 * (1 - completion / 100)}`}
                          className="text-primary transition-all duration-500"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary">
                          {Math.round(completion)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {nextVac && (
                    <div className="bg-accent/20 rounded-lg p-3 text-center">
                      <p className="text-sm text-muted-foreground mb-1">Next Vaccination</p>
                      <p className="font-semibold text-foreground">{nextVac.name}</p>
                      <p className="text-sm text-primary font-semibold">
                        {nextVac.nextDate}
                        {' '}
                        ({getDaysUntil(nextVac.nextDate)} days)
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 animate-slide-up">
            <div className="text-6xl mb-4">🐾</div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              No Pets Added Yet
            </h2>
            <p className="text-muted-foreground mb-6">
              Start by adding your first pet to track their vaccinations
            </p>
          </div>
        )}

        {/* Add Pet Button */}
        <div className="text-center">
          <Button
            onClick={handleAddPet}
            size="lg"
            className="gradient-primary hover:shadow-glow transition-smooth text-white px-8"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Another Pet
          </Button>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-muted-foreground animate-fade-in">
          <p className="text-lg font-semibold">
            Healthy Pets, Happy Hearts ❤️
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
