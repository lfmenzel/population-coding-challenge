import { useAppSelector } from "@/redux";
import { useHello } from "@/hooks";
import { useHelloName } from "@/hooks";

export const StartPage = () => {
  useHello();
  useHelloName();

  const { hello, helloName } = useAppSelector((state) => state.hello);

  return (
    <div className="flex flex-col w-full h-full gap-1 p-2">
      <div className="w-full text-foreground text-2xl">{hello}</div>
      <div className="w-full text-foreground">{helloName}</div>
    </div>
  );
};
