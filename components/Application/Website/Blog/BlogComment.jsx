import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export const BlogComment = ({ readername, readerimage }) => {
  return (
    <div className="mt-7 bg-white p-5">
      <div className="flex gap-3">
        <div className="">
          <Image
            src={readerimage}
            alt={readername}
            width={50}
            height={50}
            className="rounded-full"
          />
          <h1>{readername}</h1>
        </div>
        <Input placeholder="কমেন্ট করুন...." />
      </div>

      <div className="flex justify-end mt-3">
        <Button>Submit</Button>
      </div>
    </div>
  );
};
