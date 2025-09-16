import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/redux";
import { Button } from "@/components/ui";
import { useHello, useHelloName } from "@/hooks";

export const StartPage = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  useHello();
  useHelloName();

  const { hello, helloName } = useAppSelector((state) => state.hello);

  return (
    <div className="flex flex-col w-full h-full gap-1 p-2">
      <div className="w-full text-foreground text-2xl">{hello}</div>
      <div className="w-full text-foreground">{helloName}</div>
      <div className="my-10">
        <Button onClick={() => navigate("/population")} className="max-w-50">
          {t("startPage.population")}
        </Button>
      </div>
    </div>
  );
};
