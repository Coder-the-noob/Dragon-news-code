import { useState } from "react";
import { FaEye, FaStar, FaRegBookmark, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const { id, title, author, thumbnail_url, details, total_view, rating } =
    news;

  const [expanded, setExpanded] = useState(false);

  const publishedDate = new Date(author?.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="text-accent shadow-lg bg-white space-y-4 relative p-5">
      {/* Top Right Icons */}
      <div className="absolute right-8 top-12 flex items-center gap-4 text-gray-500 text-xl cursor-pointer">
        <FaRegBookmark className="hover:text-primary" />
        <FaShareAlt className="hover:text-primary" />
      </div>

      {/* Author */}
      <div className="bg-base-200 flex items-center gap-4 p-3">
        <img
          src={author?.img}
          alt={author?.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="font-semibold text-lg">{author?.name}</h2>
          <p className="text-sm text-gray-500">{publishedDate}</p>
        </div>
      </div>

      {/* Title */}
      <Link to={`/news/${id}`} className="hover:text-primary">
        <h1 className="text-xl font-bold leading-snug cursor-pointer mb-3">
          {title}
        </h1>
      </Link>

      {/* Thumbnail */}
      <img
        src={thumbnail_url}
        className="rounded-lg w-full object-cover"
        alt="news thumbnail"
      />

      {/* Details */}
      <p className="text-gray-700">
        {expanded ? details : `${details.slice(0, 200)}...`}{" "}
        <span
          onClick={() => setExpanded(!expanded)}
          className="text-primary font-semibold cursor-pointer"
        >
          {expanded ? "Show Less" : "Read More"}
        </span>
      </p>

      {/* Bottom: Rating + Views */}
      <div className="flex items-center justify-between pt-3 border-t">
        {/* Rating */}
        <div className="flex items-center justify-center gap-1 text-orange-500 text-lg">
          {/* Stars */}
          {[...Array(rating?.number || 0)].map((_, index) => (
            <FaStar key={index} />
          ))}

          {/* Rating Number */}
          <span className="text-gray-700 font-semibold ml-1">
            {rating?.number}
          </span>
        </div>

        {/* Views */}
        <div className="flex items-center gap-2 text-gray-600">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
