import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <main className="max-w-5xl mx-auto pt-28 pb-16 px-6 md:px-10 text-secondary-800 font-sans bg-secondary-50">
      <h1 className="text-4xl font-bold mb-10 text-center text-primary-800">About LayerUp</h1>

      <section className="mb-12">
        <p className="text-lg leading-relaxed text-center max-w-3xl mx-auto">
          Welcome to <span className="font-semibold text-primary-700">LayerUp</span>, your destination for high-quality,
          customizable outerwear. We specialize in crafting stylish, durable jackets and fashion pieces that combine modern design
          with personal expression.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-primary-700">Our Story</h2>
        <p className="text-base leading-relaxed">
          LayerUp was born out of a passion for wearable individuality. We wanted to create more than just clothing—
          we envisioned garments that tell a story. Whether it's a jacket adorned with personalized patches or a hoodie with a bold
          message, every piece is made to showcase your identity.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-primary-700">What We Offer</h2>
        <ul className="list-disc list-inside space-y-3 pl-2 text-base leading-relaxed">
          <li>
            <span className="font-semibold text-primary-600">Custom Jackets & Coats:</span> Designed with your achievements in mind —
            personalize with patches, embroidery, and more.
          </li>
          <li>
            <span className="font-semibold text-primary-600">Hoodies:</span> Trendy, cozy, and made for modern self-expression.
          </li>
          {/* <li>
            <span className="font-semibold text-primary-600">Exclusive Patches:</span> Create or choose meaningful patches that amplify
            your look.
          </li> */}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-primary-700">Create Your Own Fashion</h2>
        <p className="text-base leading-relaxed">
          At LayerUp, your style leads the way. Our customization tools make it easy for you to design something truly unique — a
          jacket that celebrates your story, or a patch that symbolizes a personal victory.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-primary-700">Our Values</h2>
        <p className="text-base leading-relaxed">
          We believe in <span className="font-semibold">innovation</span>, <span className="font-semibold">authenticity</span>, and
          <span className="font-semibold">connection</span>. From quality materials to transparent processes, we are dedicated to
          delivering excellence—because your expression deserves the best.
        </p>
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-semibold mb-4 text-primary-700">Join the Movement</h2>
        <p className="text-base leading-relaxed max-w-2xl mx-auto">
          Be part of the LayerUp community. Customize your style, celebrate your milestones, and wear your identity with pride.
          <br />
          <span className="font-semibold text-primary-600">LayerUp — where your story becomes fashion.</span>
        </p>
      </section>
    </main>
  );
};

export default AboutPage;
