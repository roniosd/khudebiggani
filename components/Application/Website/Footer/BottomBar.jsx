import { APP_BUILD_TIME, APP_VERSION } from "@/app/verson";
import dayjs from "dayjs";
import Link from "next/link";

export const BottomBar = ({ copyright }) => {
  return (
    <div className="border-t py-4 text-sm">
      <div className="contener px-4 flex flex-col gap-2 justify-center items-center md:flex-row md:justify-between">
        <p className="text-gray-600">{copyright} </p>
        <p className="text-gray-600">
          Made with ❤️ by{" "}
          <Link
            href="https://softbin.com.bd"
            target="_blank"
            className="text-blue-500 hover:underline"
          >
            Softbin
          </Link>
        </p>
        <p className="text-gray-600 pb-5 lg:pb-0">
          V <b className="mr-3">{APP_VERSION}</b> Last Update :{" "}
          {dayjs(APP_BUILD_TIME).format("DD MMMM, YYYY")}
        </p>
      </div>
    </div>
  );
};
