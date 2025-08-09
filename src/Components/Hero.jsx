import { ArrowUpRight } from "lucide-react";

const Hero = () => {
  const links = [
    { media: "LinkedIn", handler: "https://www.linkedin.com/in/sandeepaakash" },
    { media: "Github", handler: "https://www.github.com/sandeepakash07" },
    { media: "Telegram", handler: "https://www.telegram.com/sandhipakash" },
    { media: "Instagram", handler: "https://www.instagram.com/sandeepakash_" },
  ];

  const btnBase =
    "bg-slate-200 text-slate-500 font-medium rounded-full transition hover:scale-105 hover:bg-white";

  return (
    <section className="h-full flex flex-col justify-center items-center gap-10 text-center">
      {/* Title + Buttons */}
      <div className="flex flex-col md:flex-row items-center justify-evenly gap-8">
        <h1 className="font-bold text-5xl md:text-7xl text-white">
          Full-Stack Developer
        </h1>
        <div className="flex gap-2">
          <button className={`${btnBase} px-8 py-3`}>Projects</button>
          <button className={`${btnBase} px-4 py-3`}>
            <ArrowUpRight />
          </button>
        </div>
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
    </section>
  );
};

export default Hero;
