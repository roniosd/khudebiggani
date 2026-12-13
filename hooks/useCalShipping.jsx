import { useSelector } from "react-redux";
import { useGetAll } from "./useGetAll";

export const useCalShipping = (district = null, numofBook = null) => {
  const { data: setting } = useGetAll("setting", "/api/siteSetting");
  const item = useSelector((store) => store.cartStore);
  const totalBook = numofBook !== null ? numofBook : item?.count;

  const charge = district
    ? district === "Dhaka"
      ? setting?.shipping_in_dhaka || 50
      : district === "Dhaka Sub Urban"
        ? setting?.sub_urban || 60
        : setting?.shipping_out_of_dhaka || 90
    : 50;

  const extraBooks = Math.floor(Math.max(0, totalBook - 1) / 2);

  const shippingcharge = extraBooks * 5 + charge;

  // Return an object for easier destructuring
  return { shippingcharge };
};
