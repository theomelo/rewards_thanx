import { createSlice } from "@reduxjs/toolkit";
import { saveResponse, beforeVisit } from "@thoughtbot/superglue";
import { PayloadAction } from  "@reduxjs/toolkit";

type FlashState = Record<string, string>;

const initialState: FlashState = {};

export const flashSlice = createSlice({
  name: "flash",
  initialState: initialState,
  reducers: {
    clearFlash(state, { payload }: { payload: string }) {
      const key = payload;
      if (!key) {
        return {};
      }

      delete state[key];

      return {
        ...state,
      };
    },
    flash(state, action: PayloadAction<{ message: string; type: string }>) {
      const { payload } = action;
      return {
        ...state,
        ...payload,
      };
    },
  },
  extraReducers: (builder) => {
    builder.addCase(beforeVisit, (_state, _action) => {
      return {};
    });
    builder.addCase(saveResponse, (state, action) => {
      const { page } = action.payload;

      return {
        ...state,
        ...(page.slices.flash as FlashState),
      };
    });
  },
});

export const { clearFlash, flash } = flashSlice.actions;
