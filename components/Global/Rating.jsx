import { StarIcon } from "lucide-react";
import { useState } from "react";

const Rating = ({ value, onChange, size = 28 }) => {
  const [hover, setHover] = useState(0);
  return (
    <div>
      <div className="flex items-center space-x-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            size={Number(size)}
            className={`cursor-pointer transition 
              ${
                (hover || value) >= star
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }`}
            onMouseEnter={() => setHover(star)}
            onMouseLeave={() => setHover(0)}
            onClick={() => onChange(star)}
          />
        ))}
      </div>
    </div>
  );
};

export default Rating;
