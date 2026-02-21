import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";
import { useSurveyStore } from "@/store/surveyStore";
import {
  LogOut, MapPin, ClipboardList, User, ChevronRight, CheckCircle2, Clock, BarChart3,
} from "lucide-react";

const DUMMY_STATS = {
  totalSurveys: 24,
  todaySurveys: 3,
  pendingSync: 1,
};

export default function Dashboard() {
  const { surveyor, selectedVillage, selectVillage, clearVillage, logout } = useAuthStore();
  const resetSurvey = useSurveyStore((s) => s.resetSurvey);
  const navigate = useNavigate();

  if (!surveyor) {
    navigate("/");
    return null;
  }

  const handleStartSurvey = () => {
    resetSurvey();
    navigate("/survey");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{surveyor.name}</p>
              <p className="text-xs text-muted-foreground">{surveyor.phone}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="text-muted-foreground hover:text-destructive transition-colors p-2">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total", value: DUMMY_STATS.totalSurveys, icon: BarChart3, color: "text-primary" },
            { label: "Today", value: DUMMY_STATS.todaySurveys, icon: CheckCircle2, color: "text-success" },
            { label: "Pending", value: DUMMY_STATS.pendingSync, icon: Clock, color: "text-warning" },
          ].map((stat) => (
            <div key={stat.label} className="survey-card text-center py-4">
              <stat.icon className={`w-5 h-5 mx-auto mb-1 ${stat.color}`} />
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Village Selection */}
        <div className="survey-card space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Select Village</h2>
          </div>

          {selectedVillage ? (
            <div className="flex items-center justify-between bg-primary/5 rounded-lg p-3 border border-primary/20">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-foreground">{selectedVillage}</span>
              </div>
              <button onClick={clearVillage} className="text-xs text-primary hover:underline">Change</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {surveyor.assignedVillages.map((village) => (
                <button
                  key={village}
                  onClick={() => selectVillage(village)}
                  className="text-left px-3 py-2.5 rounded-lg border border-border text-sm text-foreground hover:bg-muted hover:border-primary/30 transition-all"
                >
                  {village}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Start Survey */}
        <button
          onClick={handleStartSurvey}
          disabled={!selectedVillage}
          className="w-full survey-card flex items-center justify-between py-4 hover:border-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <ClipboardList className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground">Start New Survey</p>
              <p className="text-xs text-muted-foreground">
                {selectedVillage ? `Village: ${selectedVillage}` : "Select a village first"}
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>

        {/* Recent Surveys (dummy) */}
        <div className="survey-card space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Recent Surveys</h2>
          {[
            { name: "Ramesh Patil", village: "Wadgaon", time: "2 hours ago" },
            { name: "Suresh Jadhav", village: "Kothrud", time: "5 hours ago" },
            { name: "Anita Deshmukh", village: "Baner", time: "Yesterday" },
          ].map((s, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="text-sm text-foreground">{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.village}</p>
              </div>
              <span className="text-xs text-muted-foreground">{s.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
