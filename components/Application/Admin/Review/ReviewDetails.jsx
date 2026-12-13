"use client";

import dayjs from "dayjs";
import Link from "next/link";
import { Edit, ExternalLink, Star } from "lucide-react";

import { useGetSingleData } from "@/hooks/useGetSingleData";
import { ADMIN_READER_DETAILS } from "@/routes/AdminPanelRoute";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getInitials } from "@/lib/utils";

const imageBaseUrl = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

function ReviewDetails({ id }) {
  const { data, isPending } = useGetSingleData(
    id,
    "api/bookreview/show",
    "book-review",
  );
  console.log(id, data);

  const review = data?.review;

  if (isPending) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          Loading review details...
        </CardContent>
      </Card>
    );
  }

  if (!review) {
    return (
      <Card>
        <CardContent className="p-6 text-sm text-muted-foreground">
          Review not found.
        </CardContent>
      </Card>
    );
  }

  const coverUrl =
    review?.cover && review?.publisherId
      ? `${imageBaseUrl}/uploads/${review.publisherId}/${encodeURIComponent(
          review.cover,
        )}`
      : `${imageBaseUrl}/uploads/default-book.png`;
  const readerPhotoUrl =
    review?.readerPhoto && review?.readerId
      ? `${imageBaseUrl}/readersMedia/${review.readerId}/${review.readerPhoto}`
      : `${imageBaseUrl}/uploads/user.png`;

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 lg:flex-row">
            <img
              src={coverUrl}
              alt={review?.bookName || "Book cover"}
              className="h-56 w-36 rounded border object-cover"
            />

            <div className="flex-1 space-y-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <Badge
                      variant={review?.status === 1 ? "default" : "secondary"}
                    >
                      {review?.status === 1 ? "Published" : "Pending"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {dayjs(review?.createdAt).format("DD MMM YYYY hh:mm A")}
                    </span>
                  </div>

                  <h1 className="text-2xl font-bold">{review?.bookName}</h1>
                  {review?.author && (
                    <p className="mt-1 text-muted-foreground">
                      by {review.author}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {review?.slug && (
                    <Button asChild variant="outline" size="sm">
                      <Link target="_blank" href={`/${review.slug}`}>
                        <ExternalLink className="size-4" />
                        View Book
                      </Link>
                    </Button>
                  )}
            
                </div>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className={`size-5 ${
                      index < Number(review?.rating || 0)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm font-medium">
                  {review?.rating || 0}/5
                </span>
              </div>

              <Separator />

              <div className="flex items-center gap-3">
                <Avatar className="size-12">
                  <AvatarImage src={readerPhotoUrl} alt={review?.readerName} />
                  <AvatarFallback className={'bg-blue-50'}>
                    {getInitials(review?.readerName)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Link
                    href={ADMIN_READER_DETAILS(review?.readerId)}
                    className="font-semibold hover:underline"
                  >
                    {review?.readerName || "Unknown reader"}
                  </Link>
                  <p className="text-sm text-muted-foreground">
                    {review?.readerEmail || review?.readerPhone || "No contact"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Review</CardTitle>
        </CardHeader>
        <CardContent>
          <div
            className="prose max-w-none text-base leading-7"
            dangerouslySetInnerHTML={{ __html: review?.review || "" }}
          />
        </CardContent>
      </Card>
    </div>
  );
}

export default ReviewDetails;
