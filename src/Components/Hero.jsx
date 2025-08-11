import { useState } from "react";

const Hero = () => {
  const links = [
    { media: "LinkedIn", handler: "https://www.linkedin.com/in/sandeepaakash" },
    { media: "Github", handler: "https://www.github.com/sandeepakash07" },
    { media: "Telegram", handler: "https://www.telegram.com/sandhipakash" },
    { media: "Instagram", handler: "https://www.instagram.com/sandeepakash_" },
  ];

  const articles = [
    {
      title: "NFT Art Gallery For Royality Transformation",
      description: "Explore how NFT technology is revolutionizing digital art ownership and royalties.",
      link: "https://www.example.com/articles1"
    },
    {
      title: "Ridge and Lasso Ressorn is Better than Ensemble",
      description: "A deep dive into Ridge and Lasso regression techniques and their advantages over ensemble methods.",
      link: "https://www.example.com/articles2"
    },
    {
      title: "TypeScript for better Scalability",
      description: "How TypeScript enhances code scalability and maintainability in large applications.",
      link: "https://www.example.com/articles3"
    },
    {
      title: "Cause of tutorial hell",
      description: "Understanding the pitfalls of tutorial hell and how to overcome it for better learning.",
      link: "https://www.example.com/articles4"
    }
  ];

  const btnBase =
    "bg-slate-200 text-slate-500 font-medium rounded-full transition hover:scale-105 hover:bg-white";

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevIndex = (currentIndex - 1 + articles.length) % articles.length;
  const nextIndex = (currentIndex + 1) % articles.length;

  const visibleArticles = [
    articles[prevIndex],
    articles[currentIndex],
    articles[nextIndex]
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center items-center gap-10 text-center px-4 md:px-8">
      {/* Title */}
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="font-bold text-4xl sm:text-5xl md:text-7xl text-white">
          Full-Stack Developer
        </h1>
      </div>

      {/* About */}
      <p className="text-white text-base sm:text-lg leading-relaxed max-w-xl">
        My goal is to write maintainable, clean, and understandable code that
        improves development efficiency and makes the process enjoyable.
      </p>

      {/* Social Links */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm sm:text-base">
        {links.map(({ media, handler }, index) => (
          <a
            key={index}
            href={handler}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnBase} px-4 py-2 sm:px-6 sm:py-2`}
          >
            {media}
          </a>
        ))}
      </div>

      {/* Articles Carousel */}
      <div className="w-full max-w-6xl">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
          Latest Articles
        </h2>
        <div className="flex flex-col sm:flex-row gap-6 items-center justify-center text-white">
          {visibleArticles.map((article, index) => {
            const isCenter = index === 1;
            return (
              <div
                key={index}
                onClick={() => {
                  if (index === 0) setCurrentIndex(prevIndex);
                  else if (index === 2) setCurrentIndex(nextIndex);
                }}
                className={`cursor-pointer transition-all duration-300 ${
                  isCenter
                    ? "w-full sm:w-80 md:w-96 h-56 sm:h-60 scale-105 shadow-2xl"
                    : "w-full sm:w-64 md:w-72 h-44 sm:h-48 opacity-70 hover:opacity-100"
                } bg-gray-900 p-4 rounded-lg shadow-md`}
              >
                <h3 className="text-lg sm:text-xl font-semibold">
                  {article.title}
                </h3>
                <p className="text-slate-500 mt-2 line-clamp-3 text-sm sm:text-base">
                  {article.description}
                </p>
                {isCenter && (
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-500 px-3 sm:px-4 py-1 rounded-full bg-slate-100 mt-4 inline-block text-sm sm:text-base"
                  >
                    Read More
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
