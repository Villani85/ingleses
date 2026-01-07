import { EventDetails } from "./EventDetails";
import { RegistrationForm } from "./RegistrationForm";

export function Hero() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0 scale-105 animate-in fade-in duration-1000"
        style={{ backgroundImage: `url('/assets/hero-runner-motion.jpg')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center min-h-screen py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-12">
            <div className="space-y-2">
              <p className="text-[#CCFF00] font-bold tracking-[0.2em] uppercase animate-in slide-in-from-left duration-700 delay-100">
                The Ultimate Night Run
              </p>
              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black text-white italic tracking-tighter leading-[0.85] uppercase drop-shadow-2xl animate-in slide-in-from-left duration-700 delay-200">
                Unleash <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                  Speed
                </span>
              </h1>
            </div>
            <div className="animate-in slide-in-from-left duration-700 delay-300">
              <EventDetails />
            </div>
          </div>
          <div className="flex justify-center lg:justify-end animate-in slide-in-from-right duration-700 delay-500">
            <RegistrationForm />
          </div>
        </div>
      </div>
    </div>
  );
}
