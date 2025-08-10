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
    <section className="h-screen flex flex-col justify-center items-center gap-10 text-center">
      {/* Title + Buttons */}
      <div className="flex flex-col md:flex-row items-center justify-evenly gap-8">
        <h1 className="font-bold text-5xl md:text-7xl text-white">
          Full-Stack Developer
        </h1>
      </div>

      {/* About */}
      <p className="text-white text-lg leading-relaxed max-w-xl">
        My goal is to write maintainable, clean, and understandable code that
        improves development efficiency and makes the process enjoyable.
      </p>

      {/* Social Links */}
      <div className="flex flex-wrap justify-center gap-4 text-lg">
        {links.map(({ media, handler }, index) => (
          <a
            key={index}
            href={handler}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnBase} px-6 py-2`}
          >
            {media}
          </a>
        ))}
      </div>

      {/* Articles Carousel-like Grid */}
      <div>
       <h2 className="text-2xl font-bold text-white mb-4">Latest Articles</h2>
      <div className="flex gap-8 items-center justify-center text-white ">
        {visibleArticles.map((article, index) => {
          const isCenter = index === 1; // middle one is always center
          return (
            <div
              key={index}
              onClick={() => {
                if (index === 0) {
                  setCurrentIndex(prevIndex); // go left
                } else if (index === 2) {
                  setCurrentIndex(nextIndex); // go right
                }
              }}
              className={`cursor-pointer transition-all duration-300 ${
                isCenter
                  ? "w-90 h-60 scale-105 shadow-2xl"
                  : "w-75 h-48 opacity-70 hover:opacity-100"
              } bg-gray-900 p-4 rounded-lg shadow-md`}
            >
              <h3 className="text-xl font-semibold">{article.title}</h3>
              <p className="text-slate-500 mt-2 line-clamp-3">
                {article.description}
              </p>
              {isCenter && (
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 px-4 py-1 rounded-full bg-slate-100 mt-4 inline-block"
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
