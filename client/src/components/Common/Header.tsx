import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/helper.ts";

export interface HeaderProps {
  label: string;
  className?: string;
}

export const Header: FC<HeaderProps> = ({ label, className }) => {
  const { t } = useTranslation();
  return (
    <div
      className={cn(
        "w-full rounded-lg text-foreground text-xs bg-foreground/10 h-7 my-5 pt-1.5",
        className,
      )}
    >
      {t(`${label}.label`)}
    </div>
  );
};
