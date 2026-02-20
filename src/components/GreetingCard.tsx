import { useState, useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ConfettiAnimation } from "./animations/ConfettiAnimation";
import { PartyPopperAnimation } from "./animations/PartyPopperAnimation";
import { GlowBurstAnimation } from "./animations/GlowBurstAnimation";
import { Sparkles } from "lucide-react";

type AnimationType = "confetti" | "party-popper" | "glow-burst" | null;

export const GreetingCard = () => {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [activeAnimation, setActiveAnimation] = useState<AnimationType>(null);

  const handleAnimationComplete = useCallback(() => {
    setActiveAnimation(null);
  }, []);

  const handleGreet = () => {
    if (!name.trim()) return;
    setGreeting(name.trim());

    // Only trigger if no animation is currently running
    if (activeAnimation) return;

    const animations: AnimationType[] = ["confetti", "party-popper", "glow-burst"];
    const random = animations[Math.floor(Math.random() * animations.length)];
    setActiveAnimation(random);
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center p-4">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* Animation layer */}
      {activeAnimation === "confetti" && (
        <ConfettiAnimation onComplete={handleAnimationComplete} />
      )}
      {activeAnimation === "party-popper" && (
        <PartyPopperAnimation onComplete={handleAnimationComplete} />
      )}
      {activeAnimation === "glow-burst" && (
        <GlowBurstAnimation onComplete={handleAnimationComplete} />
      )}

      {/* Main card */}
      <div className="relative z-10 w-full max-w-md animate-fade-in">
        <div className="rounded-2xl border border-border bg-card p-8 shadow-xl shadow-primary/5">
          {/* Icon */}
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>

          {/* Label */}
          <label
            htmlFor="name-input"
            className="mb-2 block text-center font-heading text-2xl font-bold tracking-tight text-foreground"
          >
            Enter Your Name
          </label>
          <p className="mb-6 text-center text-sm text-muted-foreground">
            Type your name and get a personalized greeting!
          </p>

          {/* Input */}
          <Input
            id="name-input"
            data-testid="name-input"
            type="text"
            placeholder="Type your name here"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleGreet()}
            className="mb-4 h-12 rounded-xl border-border bg-secondary/50 text-center text-lg font-medium placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-primary"
          />

          {/* Button */}
          <Button
            data-testid="greet-button"
            onClick={handleGreet}
            disabled={!name.trim()}
            className="h-12 w-full rounded-xl bg-primary text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-40 disabled:shadow-none"
          >
            Greet
          </Button>

          {/* Greeting display */}
          {greeting && (
            <div
              data-testid="greeting-message"
              className="mt-6 animate-bounce-in rounded-xl bg-greeting/10 p-4 text-center"
            >
              <span className="font-heading text-2xl font-bold text-greeting">
                Hello, {greeting}! 👋
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
