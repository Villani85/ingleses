"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("REGISTRATION COMPLETE. SEE YOU AT THE START LINE.");
    }, 1500);
  };

  return (
    <div className="w-full max-w-md bg-white p-8 md:p-10 shadow-2xl relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-2 bg-[#CCFF00]" />
      <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase mb-8 text-black italic">
        Secure Your Spot
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label
            htmlFor="name"
            className="text-xs font-bold uppercase tracking-widest text-gray-500"
          >
            Full Name
          </Label>
          <Input
            id="name"
            placeholder="RUNNER NAME"
            className="border-0 border-b-2 border-gray-200 rounded-none px-0 py-6 text-lg font-bold focus-visible:ring-0 focus-visible:border-black transition-colors bg-transparent placeholder:text-gray-300 uppercase"
            required
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-xs font-bold uppercase tracking-widest text-gray-500"
          >
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="EMAIL@EXAMPLE.COM"
            className="border-0 border-b-2 border-gray-200 rounded-none px-0 py-6 text-lg font-bold focus-visible:ring-0 focus-visible:border-black transition-colors bg-transparent placeholder:text-gray-300 uppercase"
            required
          />
        </div>
        <div className="space-y-2">
          <Label
            htmlFor="category"
            className="text-xs font-bold uppercase tracking-widest text-gray-500"
          >
            Distance
          </Label>
          <Select required>
            <SelectTrigger className="border-0 border-b-2 border-gray-200 rounded-none px-0 py-6 text-lg font-bold focus:ring-0 focus:border-black bg-transparent uppercase">
              <SelectValue placeholder="SELECT DISTANCE" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="5k" className="font-bold uppercase">
                5K Sprint
              </SelectItem>
              <SelectItem value="10k" className="font-bold uppercase">
                10K Challenge
              </SelectItem>
              <SelectItem value="21k" className="font-bold uppercase">
                Half Marathon
              </SelectItem>
              <SelectItem value="42k" className="font-bold uppercase">
                Full Marathon
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-16 mt-8 bg-[#CCFF00] hover:bg-[#B3E600] text-black text-xl font-black tracking-widest uppercase rounded-none transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          {isSubmitting ? "Processing..." : "Register Now"}
        </Button>
      </form>
    </div>
  );
}
