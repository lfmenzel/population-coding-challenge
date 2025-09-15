import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/redux";
import { useHello } from "@/hooks";

export const StartPage = () => {
  const { t } = useTranslation();

  useHello();

  const hello = useAppSelector((state) => state.hello.hello);

  return (
    <div className="min-h-screen max-h-screen w-full h-full text-foreground">
      {t("startPage.say")}
      {hello}
    </div>
  );
};
