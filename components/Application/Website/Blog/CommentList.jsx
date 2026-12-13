import { CommentItem } from "./CommentItem";

export const CommentList = ({ comments = [], auth, id }) => {
  if (!comments.length) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        এখনও কোনো মন্তব্য নেই।
      </div>
    );
  }

  return (
    <div>
      {comments.map((comment, index) => (
        <CommentItem key={index} {...{ comment, auth, id }} />
      ))}
    </div>
  );
};
