"use client";

import { useState } from "react";
import Image from "next/image";

const paymentMethods = [
  // {
  //   id: "cod",
  //   label: "ক্যাশ অন ডেলিভারি",
  //   description: "পণ্য হাতে পেয়ে টাকা পরিশোধ করুন",
  //   image: "/default/cod.png",
  //   fullWidth: true,
  // },
  {
    id: "bkash",
    label: "বিকাশে পেমেন্ট করুন",
    description: "মোবাইল ওয়ালেটের মাধ্যমে টাকা পরিশোধ করুন",
    image: "/default/bkash.png",
  },
  // {
  //   id: "nagad",
  //   label: "নগদ",
  //   description: "মোবাইল ওয়ালেটের মাধ্যমে টাকা পরিশোধ করুন",
  //   image: "/default/nagad.png",
  // },
  // {
  //   id: "rocket",
  //   label: "Rocket",
  //   description: "মোবাইল ওয়ালেটের মাধ্যমে টাকা পরিশোধ করুন",
  //   image: "/default/rocket.png",
  // },
  // {
  //   id: "card",
  //   label: "Visa / Mastercard",
  //   description: "কার্ডের মাধ্যমে টাকা পরিশোধ করুন",
  //   image: "/default/visa-master.png",
  // },
];

export default function PaymentMethodSelector({ selected, setSelected }) {
  return (
    <div className="max-w-3xl mx-auto bg-white border rounded p-6 space-y-6">
      {/* Section 2 */}
      <div>
        <p className="text-sm text-gray-600 mb-3">
          মোবাইল ওয়ালেটের অথবা কার্ডের মাধ্যমে টাকা পরিশোধ করুন
        </p>

        <div className=" gap-4">
          {paymentMethods
            .filter((item) => item.id !== "cod")
            .map((method) => (
              <PaymentCard
                key={method.id}
                method={method}
                selected={selected}
                setSelected={setSelected}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

function PaymentCard({ method, selected, setSelected, fullWidth }) {
  const isActive = selected === method.id;

  return (
    <div
      onClick={() => setSelected(method.id)}
      className={`
        cursor-pointer border rounded-xl p-4 flex items-center gap-4
        transition-all duration-200
        ${isActive ? "border-orange-200 bg-orange-50" : "border-gray-200"}
        ${fullWidth ? "w-full" : ""}
      `}
    >
      {/* Radio */}
      <div
        className={`
          w-5 h-5 rounded-full border flex items-center justify-center
          ${isActive ? "border-blue-600" : "border-gray-400"}
        `}
      >
        {isActive && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />}
      </div>

      {/* Logo */}
      <div className="w-16 h-10 relative">
        <Image
          src={method.image}
          alt={method.label}
          fill
          className="object-cover"
        />
      </div>
      {method.label && (
        <p className="text-sm font-medium text-gray-700">{method.label}</p>
      )}
    </div>
  );
}
