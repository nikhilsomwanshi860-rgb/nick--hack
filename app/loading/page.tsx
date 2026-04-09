import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoadingPage() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl space-y-8 flex flex-col items-center">
        {/* Animated Icon */}
        <div className="w-16 h-16 rounded-2xl bg-primary animate-bounce flex items-center justify-center text-primary-foreground text-2xl font-bold">
          Q
        </div>
        
        {/* Skeleton content */}
        <div className="w-full space-y-4">
          <Skeleton className="h-12 w-3/4 mx-auto rounded-xl" />
          <Skeleton className="h-6 w-1/2 mx-auto rounded-lg" />
        </div>

        <div className="grid grid-cols-2 gap-4 w-full pt-8">
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
        </div>
        
        <p className="text-muted-foreground font-medium animate-pulse mt-8">
          Quizzy AI is processing your notes...
        </p>
      </div>
    </div>
  );
}
