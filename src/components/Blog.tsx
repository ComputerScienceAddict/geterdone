"use client";

const posts = [
  {
    title: "5 Signs Your AC Needs Repair This Summer",
    excerpt: "Don't wait for a breakdown. Learn the warning signs that your air conditioner needs professional attention.",
    category: "HVAC Tips",
    date: "Mar 10, 2026",
    image: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/blog-1.jpg",
  },
  {
    title: "DIY vs Professional: When to Call a Handyman",
    excerpt: "Some projects are great for DIY. Others need a pro. Here's how to know the difference.",
    category: "Home Tips",
    date: "Mar 8, 2026",
    image: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/blog-2.jpg",
  },
  {
    title: "How to Prepare Your Home for Spring",
    excerpt: "Essential maintenance tasks to get your home ready for the warmer months ahead.",
    category: "Seasonal",
    date: "Mar 5, 2026",
    image: "https://handyman.fixherotheme.com/wp-content/uploads/2023/05/blog-3.jpg",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 sm:py-32 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            From the blog
          </h2>
          <p className="mt-1.5 text-slate-600 text-[15px]">
            Useful stuff we&apos;ve written
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post, i) => (
            <article
              key={post.title}
              className={`group ${i === 0 ? "md:col-span-2" : ""}`}
            >
              <a href="#" className="block">
                <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div>
                  <p className="text-slate-500 text-sm mb-2">
                    {post.category} · {post.date}
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-primary-blue transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-600 text-[15px] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                  <span className="inline-block mt-3 text-primary-orange font-medium text-sm">
                    Read more →
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
