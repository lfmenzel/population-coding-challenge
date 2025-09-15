import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface HelloState {
  hello: string;
}

const initialState: HelloState = {
  hello: "Hello",
};

export const helloSlice = createSlice({
  name: "hello",
  initialState,
  reducers: {
    setHello: (state, action: PayloadAction<string>) => {
      state.hello = action.payload;
    },
  },
});

export const { setHello } = helloSlice.actions;

export default helloSlice.reducer;
