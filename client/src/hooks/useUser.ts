// import { useAppDispatch } from "@/redux";
import { signup } from "@/api/signup.ts";
import { login } from "@/api/login.ts";
import { useAppDispatch } from "@/redux";
import { clearToken, setPassword, setToken, setUsername } from "@/redux/user";
import { setHelloName } from "@/redux/hello.ts";

export const useUser = () => {
  const dispatch = useAppDispatch();

  const signupUser = (username: string, password: string) => {
    signup(username, password);
    dispatch(setUsername(username));
    dispatch(setPassword(password));
  };

  const loginUser = (username: string, password: string) => {
    login(username, password).then(({ data }) => {
      dispatch(setToken(data.token));
    });
  };

  const logoutUser = () => {
    dispatch(clearToken());
    dispatch(setHelloName(undefined));
  };

  return { signupUser, loginUser, logoutUser };
};
