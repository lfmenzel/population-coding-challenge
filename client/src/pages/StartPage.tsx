import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/redux";
import { Button } from "@/components/ui";
import { useHello, useHelloName, usePopulation, useUser } from "@/hooks";
import { Header } from "@/components/Common";
import { MenuSM } from "@/components/menu";

export const StartPage = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  useHello();

  const { getHelloName } = useHelloName();
  const { getPopulation } = usePopulation();

  const { signupUser, loginUser, logoutUser } = useUser();
  const { hello, helloName } = useAppSelector((state) => state.hello);
  const { username, password, token } = useAppSelector((state) => state.user);

  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <MenuSM>
        <div className="w-full text-foreground grow pt-2 text-lg font-bold bg-background h-9.25">
          {t("startPage.header")}
        </div>
      </MenuSM>
      <Header label="task.1a" />
      <div className="w-full text-foreground text-2xl">{hello}</div>
      <Header label="task.1b" />
      <div className="flex flex-row w-full my-10 gap-2">
        {!username && (
          <Button onClick={() => signupUser("Lars", "soSecret")}>
            {t("user.signup")}
          </Button>
        )}
        {username && !token && (
          <Button onClick={() => loginUser(username, password || "")}>
            {t("user.login")}
          </Button>
        )}
        {username && token && (
          <Button onClick={() => getHelloName(username, token)}>
            {t("user.hello")}
          </Button>
        )}
        <div className="w-full text-foreground mt-1">{helloName}</div>
        {token && (
          <Button onClick={() => logoutUser()}>{t("user.logout")}</Button>
        )}
      </div>
      <Header label="task.2" />
      <div className="my-10">
        <Button
          onClick={() => {
            getPopulation(token || "");
            navigate("/population");
          }}
          className="max-w-50"
        >
          {t("startPage.population")}
        </Button>
      </div>
    </div>
  );
};
