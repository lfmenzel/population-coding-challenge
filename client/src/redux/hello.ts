import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface HelloState {
  hello: string;
  helloName: string;
}

const initialState: HelloState = {
  hello: "Hello",
  helloName: "HelloName",
};

export const helloSlice = createSlice({
  name: "hello",
  initialState,
  reducers: {
    setHello: (state, action: PayloadAction<string>) => {
      state.hello = action.payload;
    },
    setHelloName: (state, action: PayloadAction<string>) => {
      state.helloName = action.payload;
    },
  },
});

export const { setHello, setHelloName } = helloSlice.actions;

export default helloSlice.reducer;
