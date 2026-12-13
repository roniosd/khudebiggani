import axios from "axios";

export const SendSMS = async ({ phone, message = "" }) => {
  try {
    if (!phone) return true;

    const { data: smsGateway } = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/smsgateway`,
    );

    const { data } = await axios.get("https://bulksmsbd.net/api/smsapi", {
      params: {
        api_key: smsGateway.apikey,
        type: "text",
        number: phone,
        senderid: smsGateway.sender,
        message,
      },
    });

    if (data?.response_code !== 202) {
      throw new Error("We couldn't send the SMS. Please try again.");
    }

    return true;
  } catch (error) {
    throw new Error("We couldn't send the SMS. Please try again.");
  }
};
