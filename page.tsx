async function getNews() {
  const res = await fetch(
    "https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=10&apikey=a9699c59fb9dc275d053fc5ad0c81845"
  );

  const data = await res.json();

  return data.articles || [];
}

export default async function Home() {
  const articles = await getNews();

  return (
    <main className="min-h-screen bg-white p-8">
      <h1 className="text-5xl font-bold text-red-700 mb-8">
        CIN News Updates
      </h1>

      <nav className="flex gap-6 mb-10 font-semibold">
        <a href="/">Home</a>
        <a href="/india">India</a>
        <a href="/world">World</a>
        <a href="/politics">Politics</a>
        <a href="/business">Business</a>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((news: any, index: number) => (
          <div
            key={index}
            className="border rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={news.image}
              alt=""
              className="w-full h-56 object-cover"
            />

            <div className="p-4">
              <h2 className="font-bold text-xl mb-2">
                {news.title}
              </h2>

              <p className="text-sm text-gray-600">
                {news.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}