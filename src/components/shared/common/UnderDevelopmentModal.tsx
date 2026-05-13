"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Construction, Sparkles, Clock, BellRing } from "lucide-react";
import { useTranslations } from "next-intl";

interface UnderDevelopmentModalProps {
  isOpen: boolean;
  onClose: (open: boolean) => void;
}

export default function UnderDevelopmentModal({
  isOpen,
  onClose,
}: UnderDevelopmentModalProps) {
  const t = useTranslations("UnderDevModals");
  const progressValue = 40;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="`sm:max-w-[425px]` border-none shadow-2xl p-0 overflow-hidden rounded-3xl">
        {/* Decorative Header Background */}
        <div className="h-32 bg-tertiary-600 w-full relative flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="bg-white p-4 rounded-2xl shadow-xl z-10 animate-bounce">
            <Construction className="w-10 h-10 text-tertiary-600" />
          </div>
          <Sparkles className="absolute top-4 right-4 text-tertiary-200 w-6 h-6 animate-pulse" />
        </div>

        <div className="p-6 pt-8">
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="text-2xl font-bold text-slate-800">
              {t("underDevTitle")}
            </DialogTitle>
            <DialogDescription className="text-slate-500 pt-2 leading-relaxed">
              {t("underDevSubtitle")}
            </DialogDescription>
          </DialogHeader>

          {/* Progress Section */}
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-tertiary-600 uppercase tracking-widest">
                  {t("progressLabel")}
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  Refining User Experience
                </span>
              </div>
              <Badge
                variant="secondary"
                className="bg-tertiary-50 text-tertiary-700 hover:bg-tertiary-50 border-none"
              >
                {progressValue}%
              </Badge>
            </div>

            <Progress value={progressValue} className="h-2 bg-slate-100" />
          </div>

          {/* Meta Info */}
          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-4">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <Clock className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">
                {t("estimatedTime")}
              </p>
              <p className="text-sm font-bold text-slate-700">Q3 2026</p>
            </div>
            <Badge className="ml-auto bg-slate-800 text-white border-none">
              {t("comingSoon")}
            </Badge>
          </div>

          {/* Footer Actions */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => onClose(false)}
              className="cursor-pointer rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 py-6"
            >
              {t("close")}
            </Button>
            <Button
              onClick={() => onClose(false)}
              className="cursor-pointer rounded-xl bg-tertiary-800 hover:bg-tertiary-700 text-white shadow-lg shadow-tertiary-600/20 py-6 gap-2"
            >
              <BellRing className="w-4 h-4" />
              {t("notifyMe")}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
