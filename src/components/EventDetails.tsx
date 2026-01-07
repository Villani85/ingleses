import { Calendar, Clock, MapPin } from "lucide-react";

export function EventDetails() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-white">
      <div className="flex flex-col items-start p-4 border-l-4 border-[#CCFF00] bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2 text-[#CCFF00]">
          <Calendar className="w-5 h-5" />
          <span className="text-sm font-bold tracking-widest uppercase">
            Date
          </span>
        </div>
        <p className="text-2xl md:text-3xl font-black italic tracking-tight">
          NOV 22, 2025
        </p>
      </div>
      <div className="flex flex-col items-start p-4 border-l-4 border-[#CCFF00] bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2 text-[#CCFF00]">
          <Clock className="w-5 h-5" />
          <span className="text-sm font-bold tracking-widest uppercase">
            Start Time
          </span>
        </div>
        <p className="text-2xl md:text-3xl font-black italic tracking-tight">
          20:00 PST
        </p>
      </div>
      <div className="flex flex-col items-start p-4 border-l-4 border-[#CCFF00] bg-black/50 backdrop-blur-sm">
        <div className="flex items-center gap-2 mb-2 text-[#CCFF00]">
          <MapPin className="w-5 h-5" />
          <span className="text-sm font-bold tracking-widest uppercase">
            Location
          </span>
        </div>
        <p className="text-2xl md:text-3xl font-black italic tracking-tight">
          DTLA / FIGUEROA
        </p>
      </div>
    </div>
  );
}
