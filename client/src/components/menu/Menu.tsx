import { type FC, ReactNode } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/helper.ts";
import { Button } from "@/components/ui";
import { ArrowLeft } from "lucide-react";
import { Configure } from "@/components/Common";
import { useNavigate } from "react-router";

export interface MenuProps {
  children: ReactNode[] | ReactNode;
  backButton?: boolean;
  className?: string;
}

export const MenuSM: FC<MenuProps> = ({ children, className, backButton }) => {
  const navigate = useNavigate();
  return (
    <div
      className={cn(
        "flex flex-row w-full gap-1 sticky top-0 z-10 pb-4",
        className,
      )}
    >
      {backButton && (
        <Button
          variant="outline"
          onClick={() => navigate("/")}
          className="w-10"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
      )}
      {children}
      <div className="hidden xs:flex xs:hflex-row gap-1">
        <Configure />
      </div>
    </div>
  );
};
