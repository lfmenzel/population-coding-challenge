import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Population } from "@/api/fetchPopulation.ts";

interface populationState {
  selectedLimit: string;
  populationData?: Population;
}

const initialState: populationState = {
  selectedLimit: "5",
};

export const populationSlice = createSlice({
  name: "population",
  initialState,
  reducers: {
    setSelectedLimit: (state, action: PayloadAction<string>) => {
      state.selectedLimit = action.payload;
    },
    setPopulationData: (state, action: PayloadAction<Population>) => {
      state.populationData = action.payload;
    },
  },
});

export const { setSelectedLimit, setPopulationData } = populationSlice.actions;

export default populationSlice.reducer;
