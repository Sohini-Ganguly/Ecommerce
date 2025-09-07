import React from 'react';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
  {
    id: 1,
    title: '5 Ways to Style Your Custom Jacket',
    summary: 'Learn how to personalize and wear your custom LayerUp jacket for every occasion—from casual days to game nights.',
    author: 'LayerUp Team',
    date: 'May 25, 2025',
  },
  {
    id: 2,
    title: 'Behind the Scenes: How We Make Your Apparel',
    summary: 'Go inside our design studio and see how your ideas are transformed into one-of-a-kind pieces.',
    author: 'Sohini Ganguly',
    date: 'May 18, 2025',
  },
  {
    id: 3,
    title: 'Top 10 Patch Ideas to Show Off Your Personality',
    summary: 'Not sure what patches to choose? Here are ten creative ideas to inspire your next LayerUp look.',
    author: 'Twisha Rastogi',
    date: 'May 12, 2025',
  },
];

const BlogPage: React.FC = () => {
  return (
    <main className="pt-28 pb-20 px-4 md:px-8 bg-secondary-50 min-h-screen font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-primary-800 mb-14">LayerUp Blog</h1>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300 p-8 flex flex-col justify-between h-full"
            >
              <div>
                <h2 className="text-2xl font-semibold text-primary-700 hover:underline cursor-pointer mb-3">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-5">{post.summary}</p>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-500 mt-auto pt-4 border-t">
                <div>
                  <span>By {post.author}</span> <span className="mx-1">•</span>
                  <span>{post.date}</span>
                </div>
                <ArrowRight size={20} className="text-primary-500 hover:text-primary-600 transition" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default BlogPage;
