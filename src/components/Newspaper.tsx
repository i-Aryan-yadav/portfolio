import React from 'react';

export const NewspaperHeader = () => {
  return (
    <header className="border-b-4 border-black py-8 mb-8">
      <div className="flex flex-col items-center">
        <div className="w-full flex justify-between items-end border-b border-black pb-2 mb-2 px-4 uppercase text-xs font-sans tracking-widest">
          <span>Weather: Sunny with a chance of code</span>
          <span>Saturday, February 28, 2026</span>
          <span>Price: Two Cents</span>
        </div>
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-center my-4 leading-none">
          The Portfolio Gazette
        </h1>
        <div className="w-full border-t-2 border-black mt-2 pt-2 px-4 flex justify-center uppercase text-sm font-sans italic tracking-wide">
          "All the Code That's Fit to Print"
        </div>
      </div>
    </header>
  );
};

export const Headline = ({ title, subtitle, author }: { title: string, subtitle?: string, author: string }) => {
  return (
    <div className="mb-10 text-center">
      <h2 className="text-4xl md:text-6xl font-black uppercase mb-4 leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && <h3 className="text-xl md:text-2xl italic font-medium mb-4">{subtitle}</h3>}
      <div className="flex items-center justify-center space-x-4 border-y border-black py-2 uppercase text-xs font-sans tracking-widest">
        <span>By {author}</span>
        <span className="h-1 w-1 bg-black rounded-full"></span>
        <span>Technology Editor</span>
      </div>
    </div>
  );
};

export const Article = ({ title, content, image, imageCaption }: { title: string, content: string | React.ReactNode, image?: string, imageCaption?: string }) => {
  return (
    <div className="mb-12">
      <h4 className="text-2xl font-bold uppercase mb-4 border-b border-black pb-2">
        {title}
      </h4>
      {image && (
        <div className="mb-4">
          <div className="bg-gray-300 aspect-video w-full grayscale contrast-125 brightness-90 border border-black mb-1">
            {/* Image placeholder - in a real app would be an <img /> */}
          </div>
          {imageCaption && <p className="text-xs italic font-sans text-right">{imageCaption}</p>}
        </div>
      )}
      <div className="text-lg leading-relaxed text-justify drop-cap">
        {content}
      </div>
    </div>
  );
};

export const SidebarItem = ({ title, content }: { title: string, content: React.ReactNode }) => {
  return (
    <div className="border-l-2 border-black pl-6 mb-8">
      <h5 className="text-xl font-black uppercase mb-4 underline decoration-2 underline-offset-4">
        {title}
      </h5>
      <div className="text-base font-sans leading-snug">
        {content}
      </div>
    </div>
  );
};
