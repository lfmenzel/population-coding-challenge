import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BrowserRouter, Routes } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/redux";
import { setBreakpoint } from "@/redux/app.ts";
import { cn, useLayout } from "@/helper.ts";
import { BreakpointChecker } from "@/components/Common";
import { StartPage, PopulationPage } from "@/pages";

import "@/css/index.css";
import { RouteComponent } from "@/components/Common/Route.tsx";

export const App = () => {
  const {
    i18n: { changeLanguage },
  } = useTranslation();
  const { language } = useAppSelector((state) => state.app);

  const dispatch = useAppDispatch();
  const { layoutRef, breakpoint } = useLayout();

  useEffect(() => {
    if (breakpoint) {
      dispatch(setBreakpoint(breakpoint));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [breakpoint]);

  useEffect(() => {
    if (language === "<>") {
      changeLanguage(navigator.language.substring(0, 2) == "de" ? "de" : "en");
    } else {
      changeLanguage(language);
    }
  }, [language, changeLanguage]);

  return (
    <main className={cn("h-full text-center bg-background overflow-hidden")}>
      <div
        className="min-h-screen max-h-screen w-full p-2 md:p-4"
        ref={layoutRef}
      >
        <BrowserRouter>
          <Routes>
            {RouteComponent("/", <StartPage />)}
            {RouteComponent("/population", <PopulationPage />, false)}
          </Routes>
          <BreakpointChecker />
        </BrowserRouter>
      </div>
    </main>
  );
};
