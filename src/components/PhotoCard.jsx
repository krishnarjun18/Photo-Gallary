import { Star } from "lucide-react";
export default function PhotoCard({ photo, favourites, dispatch }) {
  const isFav = favourites.includes(photo.id);

  return (
    <div
      className="
      group
      bg-[#18181f]
      border border-[#2a2a34]
      rounded-xl
      overflow-hidden
      transition-all
      duration-300
      hover:-translate-y-2
      hover:border-purple-500
      hover:shadow-[0_10px_30px_rgba(124,58,237,0.3)]
      "
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={photo.download_url}
          alt={photo.author}
          className="
          w-full
          h-48
          object-cover
          transition-transform
          duration-500
          group-hover:scale-110
          "
        />
      </div>

      {/* Card Content */}
      <div className="flex justify-between items-center p-4">
        <p className="text-md text-gray-300 font-medium">{photo.author}</p>

        <button
          onClick={() => dispatch({ type: "TOGGLE_FAV", payload: photo.id })}
          className="transition hover:scale-110"
        >
          <Star
            size={22}
            className={
              isFav ? "text-purple-500 fill-purple-500" : "text-gray-400"
            }
          />
        </button>
      </div>
    </div>
  );
}
