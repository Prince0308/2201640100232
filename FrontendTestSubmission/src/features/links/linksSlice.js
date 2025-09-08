import { createSlice } from "@reduxjs/toolkit";

function generateCode(length = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

const linksSlice = createSlice({
  name: "links",
  initialState: [],
  reducers: {
    addLink: (state, action) => {
      let { originalUrl, validity, shortcode } = action.payload;
      const existing = state.find((l) => l.shortcode === shortcode);
      if (shortcode && existing) {
        throw new Error("Shortcode already exists");
      }
      if (!shortcode) {
        do {
          shortcode = generateCode();
        } while (state.find((l) => l.shortcode === shortcode));
      }
      const createdAt = new Date().toISOString();
      const expiresAt = new Date(
        Date.now() + (validity ? validity : 30) * 60000
      ).toISOString();
      state.push({
        originalUrl,
        shortcode,
        createdAt,
        expiresAt,
        clicks: [],
      });
    },
    addClick: (state, action) => {
      const { shortcode, source, location } = action.payload;
      const link = state.find((l) => l.shortcode === shortcode);
      if (link) {
        link.clicks.push({
          ts: new Date().toISOString(),
          source,
          location,
        });
      }
    },
  },
});

export const { addLink, addClick } = linksSlice.actions;
export default linksSlice.reducer;
