import { Link } from "react-router-dom";
import Rating from "./Rating";

export default function CardKatalog({ book }) {
  return (
    <Link
      to={`/books/${book.id}`}
      key={book.id}
      className="bg-white rounded-xl shadow overflow-hidden"
    >
      <img src={book.cover_image} className="h-40 w-full object-cover" />
      <div className="p-3 flex gap-1 justify-between items-center">
        <div>
          <h3 className="font-semibold">{book.title}</h3>
          <p className="text-sm text-gray-500">{book.author}</p>
        </div>
        <div>
          <Rating value={book.rating} />
        </div>
      </div>
    </Link>
  );
}
