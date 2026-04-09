import React from "react";
import { History, UserCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

const mockHistory = [
  { id: 1, title: "Quantum Physics Basics", date: "2 mins ago" },
  { id: 2, title: "Modern Architecture", date: "1 hour ago" },
  { id: 3, title: "Healthy Cooking 101", date: "Yesterday" },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-card/50 backdrop-blur-sm h-screen flex flex-col hidden md:flex">
      <div className="p-6">
        <div className="flex items-center gap-2 font-bold text-xl mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            Q
          </div>
          Quizzy AI
        </div>
        
        <Button className="w-full justify-start gap-2 mb-6" variant="outline">
          <Plus className="w-4 h-4" />
          New Quiz
        </Button>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
            <History className="w-4 h-4" />
            History
          </div>
          <div className="space-y-1">
            {mockHistory.map((item) => (
              <button
                key={item.id}
                className="w-full text-left p-2 rounded-md hover:bg-accent text-sm transition-colors group"
              >
                <div className="font-medium truncate">{item.title}</div>
                <div className="text-xs text-muted-foreground">{item.date}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto p-6 border-t">
        <button className="flex items-center gap-3 w-full hover:bg-accent p-2 rounded-lg transition-colors">
          <UserCircle className="w-8 h-8 text-muted-foreground" />
          <div className="text-left">
            <div className="text-sm font-medium">My Account</div>
            <div className="text-xs text-muted-foreground">Premium Plan</div>
          </div>
        </button>
      </div>
    </aside>
  );
}
