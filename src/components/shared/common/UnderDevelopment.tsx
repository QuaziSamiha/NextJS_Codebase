"use client";

import React, { useState } from "react";
import {
  HardHat,
  Construction,
  Clock,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export default function UnderDevelopment() {
  const t = useTranslations("UnderDevelopment");
  const [progress] = useState(40);

  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 mt-12 animate-in fade-in duration-700">
      <div className="w-full max-w-4xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-tertiary-800 shadow-lg shadow-tertiary-800/20">
              <Construction size={48} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-slate-800">
            {t("title")}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Progress Card */}
        <Card className="mb-8 border-0 shadow-xl overflow-hidden rounded-2xl">
          <div className="py-4 px-6 flex items-center gap-2 text-white bg-tertiary-800">
            <HardHat size={20} />
            <h2 className="text-xl font-semibold">{t("progressTitle")}</h2>
          </div>
          <CardContent className="p-8 bg-white">
            <div className="mb-8">
              <div className="flex justify-between mb-3">
                <span className="font-semibold text-slate-700">{t("overall")}</span>
                <span className="font-bold text-tertiary-800">{progress}%</span>
              </div>

              {/* Functional Progress Bar */}
              <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-tertiary-800 transition-all duration-1000 ease-out rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Task List */}
            <div className="grid sm:grid-cols-2 gap-4">
              <StatusItem icon={<CheckCircle2 size={18}/>} label="Design Phase" status="Completed" variant="success" />
              <StatusItem icon={<Construction size={18}/>} label="Backend" status="35%" variant="info" />
              <StatusItem icon={<Construction size={18}/>} label="Frontend" status="50%" variant="info" />
              <StatusItem icon={<Clock size={18}/>} label="Testing & QA" status="Pending" variant="outline" />
            </div>
          </CardContent>
        </Card>

        {/* Info Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <Card className="border-0 shadow-md bg-white hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-50">
                  <Sparkles size={24} className="text-tertiary-800" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{t("expectedTitle")}</h3>
                  <p className="text-sm text-slate-500 mb-3">{t("expectedDesc")}</p>
                  <Badge className="bg-tertiary-800 text-white border-none hover:bg-tertiary-700">
                    {t("comingSoon")}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md bg-white hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-rose-50">
                  <AlertTriangle size={24} className="text-rose-500" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">{t("waitTitle")}</h3>
                  <p className="text-sm text-slate-500">{t("waitDesc")}</p>
                  <Button variant="link" className="p-0 h-auto mt-2 text-rose-500 hover:text-rose-600 gap-1 text-sm no-underline hover:underline">
                    Learn more <ChevronRight size={14} />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Separator className="my-8 bg-slate-200 opacity-50" />

        {/* Footer Actions */}
        <div className="text-center pb-12">
          <p className="mb-6 text-slate-500 italic">
            {t("exploreMore")}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/">
              <Button variant="outline" className="cursor-pointer border-tertiary-800 text-tertiary-800 hover:bg-tertiary-50 hover:text-tertiary-800 px-8 py-6 rounded-xl transition-colors">
                {t("returnHome")}
              </Button>
            </Link>
            <Link href="https://atilimited.net/" target="_blank">
              <Button className="cursor-pointer bg-tertiary-800 hover:bg-tertiary-50 text-white hover:text-tertiary-800 px-8 py-6 rounded-xl shadow-lg shadow-tertiary-800/20 transition-all active:scale-95">
                {t("contactSupport")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper Sub-component
function StatusItem({ icon, label, status, variant }: { 
  icon: React.ReactNode, 
  label: string, 
  status: string, 
  variant: 'success' | 'info' | 'outline' 
}) {
  const variants = {
    success: "bg-emerald-100 text-emerald-700 border-none",
    info: "bg-sky-50 text-sky-700 border-none",
    outline: "text-slate-400 bg-transparent border-slate-200"
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg border border-slate-50 bg-slate-50/30">
      <span className="text-slate-400">{icon}</span>
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <Badge 
        className={cn("ml-auto text-[10px] uppercase tracking-wider font-bold", variants[variant])} 
        variant={variant === 'outline' ? 'outline' : 'default'}
      >
        {status}
      </Badge>
    </div>
  );
}