import SystemTokenModel from "@/models/SystemToken.model";
import axios from "axios";

const TOKEN_KEY = "bkash_token";
const TTL_SECONDS = 3300; // 55 minutes

export const getBkashToken = async () => {
  // 1️⃣ Check if token exists
  const existing = await SystemTokenModel.findOne({ key: TOKEN_KEY });

  if (existing) {
    return existing.value;
  }

  // 2️⃣ Generate new token from bKash
  const { data } = await axios.post(
    `${process.env.BKASH_BASE_URL}/tokenized/checkout/token/grant`,
    {
      app_key: process.env.BKASH_APP_KEY,
      app_secret: process.env.BKASH_APP_SECRET,
    },
    {
      headers: {
        username: process.env.BKASH_USERNAME,
        password: process.env.BKASH_PASSWORD,
      },
    },
  );

  const newToken = data.id_token;

  const expireAt = new Date(Date.now() + TTL_SECONDS * 1000);

  // 3️⃣ Upsert ensures only one document
  await SystemTokenModel.findOneAndUpdate(
    { key: TOKEN_KEY },
    { value: newToken, expireAt },
    { upsert: true, new: true },
  );

  return newToken;
};
