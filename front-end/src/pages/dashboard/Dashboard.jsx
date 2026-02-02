import { Link } from "react-router-dom";
import Rating from "../../components/Rating";
import CardKatalog from "../../components/CardKatalog";
import useGetDatas from "../../hooks/useGetDatas";
import useGetDataAuthors from "../../hooks/useGetDataAuthors";
import useGetDataPopular from "../../hooks/useGetDataPopular";

const popularBooks = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  title: `Buku Populer ${i + 1}`,
  rating: (5 - i * 0.2).toFixed(1),
}));

export default function Dashboard() {
  const { datas, loading, error } = useGetDatas("/books");
  const {
    datas: popularBooksData,
    loading: loadingPopular,
    error: errorPopular,
  } = useGetDataPopular("/books/rate/popular");
  const {
    datas: authors,
    loading: loadingAuthors,
    error: errorAuthors,
  } = useGetDataAuthors("/books/authors/grouped");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* KIRI – KATALOG */}
      <div className="lg:col-span-3">
        <h2 className="text-xl font-bold mb-4">📚 Katalog Buku</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {loading ? (
            <p>Loading...</p>
          ) : (
            datas.map((book) => <CardKatalog book={book} key={book.id} />)
          )}
        </div>
      </div>

      {/* KANAN */}
      <div className="lg:col-span-1 hidden lg:flex flex-col gap-6">
        {/* BUKU POPULER */}
        <div className="bg-white rounded-xl shadow p-4 h-[320px] flex flex-col">
          <h3 className="font-bold mb-3">🔥 Buku Populer</h3>

          <div className="overflow-y-auto space-y-3 pr-1">
            {loadingPopular ? (
              <p className="text-sm text-gray-500">Loading...</p>
            ) : (
              popularBooksData.map((book) => (
                <div
                  key={book.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <span className="text-sm">{book.title}</span>
                  <Rating value={book.rating} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* PENULIS POPULER */}
        <div className="bg-white rounded-xl shadow p-4 h-[260px] flex flex-col">
          <h3 className="font-bold mb-3">✍️ Penulis Populer</h3>

          <div className="overflow-y-auto space-y-3 pr-1">
            {loadingAuthors ? (
              <p className="text-sm text-gray-500">Loading...</p>
            ) : (
              authors.map((author, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span>{author.author}</span>
                  <span className="text-gray-500">
                    {author.book_count} buku
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
