import { SignupForm } from "@/components/signup-form";
import { Layers } from "lucide-react";
import React from "react";

function Signup() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,#2b2f3a_0%,#191b21_55%,#121317_100%)] px-4 py-12 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
      />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-[140px]" />
      <div className="relative z-10 w-full max-w-lg">
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="grid size-14 place-items-center rounded-2xl bg-white text-zinc-900 shadow-[0_10px_40px_rgba(255,255,255,0.12)]">
            <Layers size={36} color="red" />
          </div>
          <p className="mt-4 text-sm font-medium tracking-tight text-zinc-200">
            Task Automation
          </p>
        </div>
        <div>
          <SignupForm />
        </div>
      </div>
    </div>
  );
}

export default Signup;
