import Image from "next/image";

export const LeftSite = ({ isSignup = false }) => {
  return (
    <div
      className={`relative  overflow-hidden md:block md:w-5/12 lg:w-1/2 ${
        isSignup ? "rounded-2xl shadow-lg" : ""
      }`}
    >
      <Image
        className="object-cover"
        src={
          isSignup ? "/default/sign-up-image.png" : "/default/sign-in-image.png"
        }
        alt=""
        aria-hidden="true"
        fill
        sizes="(min-width: 1024px) 32rem, 40vw"
        priority
      />
    </div>
  );
};
