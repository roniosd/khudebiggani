import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const CommentForm = ({
  comment,
  setComment,
  submitComment,
  isPending,
  isEdit,
}) => {
  return (
    <div className="flex-1">
      <Textarea
        rows={4}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="এই লেখাটি সম্পর্কে আপনার মতামত লিখুন..."
      />

      <div className="mt-3 flex justify-end gap-3">
        {isEdit && (
          <Button variant={"outline"} onClick={() => setComment(null)}>
            Cancel
          </Button>
        )}

        <Button onClick={submitComment} disabled={isPending || !comment?.trim()}>
          {isPending
            ? "পাঠানো হচ্ছে..."
            : isEdit
              ? "আপডেট করুন"
              : "প্রকাশ করুন"}
        </Button>
      </div>
    </div>
  );
};
