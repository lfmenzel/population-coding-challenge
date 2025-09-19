import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { useAppSelector } from "@/redux";
import { Button } from "@/components/ui";
import { useHello, useHelloName, useUser } from "@/hooks";
import { Header } from "@/components/Common";

export const StartPage = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  useHello();

  const { getHelloName } = useHelloName();
  const { signupUser, loginUser, logoutUser } = useUser();
  const { hello, helloName } = useAppSelector((state) => state.hello);
  const { username, password, token } = useAppSelector((state) => state.user);

  return (
    <div className="flex flex-col w-full h-full gap-1 p-2">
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
          <Button onClick={() => loginUser(username, password)}>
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
        <Button onClick={() => navigate("/population")} className="max-w-50">
          {t("startPage.population")}
        </Button>
      </div>
    </div>
  );
};
