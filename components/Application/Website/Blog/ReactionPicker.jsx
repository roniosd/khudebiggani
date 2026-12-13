"use client";

import axios from "axios";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BiLike } from "react-icons/bi";
import { FaRegHeart, FaRegAngry } from "react-icons/fa";
import { AiFillLike } from "react-icons/ai";
import { FcLike } from "react-icons/fc";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useFormMutation } from "@/hooks/useFormMutation";
import { cn } from "@/lib/utils";
import { FaFaceAngry } from "react-icons/fa6";
const formatNumber = (value = 0) =>
  new Intl.NumberFormat("en", {
    notation: "compact",
    compactDisplay: "short",
  }).format(value);

export const ReactionPicker = ({
  blogId,
  auth,
  reactions,
  userReaction,
  readonly,
}) => {
  const router = useRouter();

  const [activeReaction, setActiveReaction] = useState(userReaction);

  const [loadingReaction, setLoadingReaction] = useState(null);

  const reactionsData = [
    {
      type: "likes",
      count: reactions?.likes || 0,
      icon: BiLike,
      activeicon: AiFillLike,
      color: "data-[active=true]:bg-blue-50 data-[active=true]:text-blue-600",
    },
    {
      type: "love",
      count: reactions?.love || 0,
      icon: FaRegHeart,
      activeicon: FcLike,
      color: "data-[active=true]:bg-red-50 data-[active=true]:text-red-500",
    },
    {
      type: "angry",
      count: reactions?.angry || 0,
      icon: FaRegAngry,
      activeicon: FaFaceAngry,
      color:
        "data-[active=true]:bg-orange-50 data-[active=true]:text-orange-500",
    },
  ];

  const fn = async (values) => {
    const { data } = await axios.put(`/api/blog/reaction/${blogId}`, values);

    return data;
  };

  const { mutate, isPending } = useFormMutation(fn);

  const handleReaction = (reaction_type) => {
    if (!auth || isPending) return;

    setLoadingReaction(reaction_type);

    mutate(
      {
        readerid: auth?._id,
        reaction_type,
      },
      {
        onSuccess: () => {
          setActiveReaction(reaction_type);
          router.refresh();
        },
        onSettled: () => {
          setLoadingReaction(null);
        },
      },
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {reactionsData.map((item) => {
        const isActive = activeReaction === item.type;
        const Icon = isActive ? item.activeicon : item.icon;

        const isLoading = loadingReaction === item.type;

        return (
          <Button
            key={item.type}
            type="button"
            variant="outline"
            disabled={isPending || readonly}
            data-active={isActive}
            onClick={() => handleReaction(item.type)}
            className={cn(
              "gap-2 rounded-full transition-all",
              "hover:scale-105",
              item.color,
            )}
          >
            {isLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Icon size={24} />
            )}

            <span>{formatNumber(Number(item.count))}</span>
          </Button>
        );
      })}
    </div>
  );
};
