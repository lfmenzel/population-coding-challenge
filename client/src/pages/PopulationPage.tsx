import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";

import { Configure, Switcher } from "@/components/Common";
import { setSelectedLimit } from "@/redux/population.ts";
import { useAppDispatch, useAppSelector } from "@/redux";
import { Button } from "@/components/ui";
import { usePopulation } from "@/hooks/usePopulation.ts";
import { TableComponent } from "@/components/Visualisation/TableComponent.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";
import { ChartComponent } from "@/components/Visualisation/ChartComponent.tsx";

export const PopulationPage = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  usePopulation();

  const dispatch = useAppDispatch();
  const { selectedLimit, populationData } = useAppSelector(
    (state) => state.population,
  );

  const limits: string[] = ["3", "5", "10"];
  const [limit, setLimit] = useState(selectedLimit);

  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="flex flex-row w-full gap-1 sticky top-0 z-10 pb-4">
        <Button
          variant="outline"
          onClick={() => navigate("/")}
          className="w-10"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="w-full text-foreground grow pt-2 text-lg font-bold bg-background h-9.25">
          {t("population.header")}
        </div>
        <Switcher
          options={limits}
          selected={limit}
          onChange={(timeFrame: string) => {
            setLimit(timeFrame);
            dispatch(setSelectedLimit(timeFrame));
          }}
          unit={t("menu.frame.unit")}
          className="w-20"
        />
        <div className="hidden xs:flex xs:hflex-row gap-1">
          <Configure />
        </div>
      </div>
      <div className="items-center justify-center flex flex-col w-full mt-15 mb-10">
        {populationData && (
          <Tabs defaultValue="diagram" className="w-[90%]">
            <TabsList className="w-full mb-5">
              <TabsTrigger value="diagram">
                {t(`population.tab.chart`)}
              </TabsTrigger>
              <TabsTrigger value="table">
                {t(`population.tab.table`)}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="diagram">
              <ChartComponent
                data={populationData.data}
                className="h-[400px] w-full"
              />
            </TabsContent>
            <TabsContent value="table">
              <TableComponent
                headers={populationData.columns}
                rows={populationData.data}
              />
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};
