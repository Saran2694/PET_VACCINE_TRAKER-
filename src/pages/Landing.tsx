import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { login, signup } from "@/lib/storage";
import { toast } from "sonner";

const Landing = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [signupData, setSignupData] = useState({
    username: "",
    mobile: "",
    password: "",
    confirmPassword: ""
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(loginData.username, loginData.password)) {
      toast.success("Welcome back! 🐾");
      navigate("/pet-selection");
    } else {
      toast.error("Invalid credentials. Please try again.");
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      toast.error("Passwords don't match!");
      return;
    }
    if (signupData.mobile.length !== 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }
    if (signup(signupData.username, signupData.mobile, signupData.password)) {
      toast.success("Account created successfully! 🎉");
      navigate("/pet-selection");
    } else {
      toast.error("Username already exists. Please choose another.");
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Background with gradient overlay (fixed and fully opaque so no page image shows) */}
      <div className="fixed inset-0 z-0 gradient-warm opacity-100" />
      
      {/* Floating paw prints */}
      <div className="absolute top-20 left-10 text-6xl animate-float-paw opacity-60">🐾</div>
      <div className="absolute top-40 right-20 text-5xl animate-float-paw opacity-50" style={{ animationDelay: '1s' }}>🐾</div>
      <div className="absolute bottom-32 left-1/4 text-4xl animate-float-paw opacity-40" style={{ animationDelay: '2s' }}>🐾</div>
      <div className="absolute bottom-20 right-1/3 text-5xl animate-float-paw opacity-50" style={{ animationDelay: '1.5s' }}>🐾</div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {/* Header */}
        <div className="text-center mb-8 animate-slide-up">
          <div className="text-7xl mb-4">🐾</div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-lg">
            Pet Vaccination Tracker
          </h1>
          <p className="text-xl text-white/90 drop-shadow">
            Keep your furry friends safe and healthy
          </p>
        </div>

        {/* Auth Form */}
        <div className="w-full max-w-md glass-card p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
                Login
              </TabsTrigger>
              <TabsTrigger value="signup" className="data-[state=active]:gradient-primary data-[state=active]:text-white">
                Sign Up
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <Label htmlFor="login-username">Username</Label>
                  <Input
                    id="login-username"
                    value={loginData.username}
                    onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                    required
                    className="mt-1 focus:ring-2 focus:ring-primary transition-smooth"
                  />
                </div>
                <div>
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    required
                    className="mt-1 focus:ring-2 focus:ring-primary transition-smooth"
                  />
                </div>
                <Button type="submit" className="w-full gradient-primary hover:shadow-glow transition-smooth text-white">
                  Login 🐾
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <Label htmlFor="signup-username">Username</Label>
                  <Input
                    id="signup-username"
                    value={signupData.username}
                    onChange={(e) => setSignupData({ ...signupData, username: e.target.value })}
                    required
                    className="mt-1 focus:ring-2 focus:ring-primary transition-smooth"
                  />
                </div>
                <div>
                  <Label htmlFor="signup-mobile">Mobile Number</Label>
                  <Input
                    id="signup-mobile"
                    type="tel"
                    pattern="[0-9]{10}"
                    value={signupData.mobile}
                    onChange={(e) => setSignupData({ ...signupData, mobile: e.target.value })}
                    required
                    className="mt-1 focus:ring-2 focus:ring-primary transition-smooth"
                  />
                </div>
                <div>
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    value={signupData.password}
                    onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                    required
                    className="mt-1 focus:ring-2 focus:ring-primary transition-smooth"
                  />
                </div>
                <div>
                  <Label htmlFor="signup-confirm">Confirm Password</Label>
                  <Input
                    id="signup-confirm"
                    type="password"
                    value={signupData.confirmPassword}
                    onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                    required
                    className="mt-1 focus:ring-2 focus:ring-primary transition-smooth"
                  />
                </div>
                <Button type="submit" className="w-full gradient-primary hover:shadow-glow transition-smooth text-white">
                  Sign Up 🐾
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        {/* About Section */}
        <div className="mt-12 max-w-2xl glass-card p-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-3xl font-bold text-center mb-6 text-primary">🐶 Welcome to Pet Vaccination Tracker!</h2>
          <div className="space-y-4 text-foreground/80 text-center">
            <p className="text-lg">
              Your one-stop solution for keeping your furry, feathery, and scaly friends safe and healthy.
            </p>
            <p>
              Track vaccinations, receive smart reminders, and never miss a dose again.
            </p>
            <p>
              Our intelligent system calculates next vaccination dates automatically and sends SMS reminders to your registered mobile number.
            </p>
            <p className="text-xl font-semibold text-primary mt-6">
              Love deserves protection 🐾
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
