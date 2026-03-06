/* eslint-disable linebreak-style */
/* eslint-disable react/jsx-filename-extension */
/* eslint-disable import/extensions */

import React, { useState } from 'react';
import { Fade } from 'react-awesome-reveal';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function VideoShowcase() {
  const videos = [
    'https://drive.google.com/file/d/15fzaUquKBwFAy85ag6WfhDZTTc38MszU/preview',
    'https://drive.google.com/file/d/1c4ukHZqGhC7MRy_0BPyfc8O4ij7nSuPQ/preview',
    'https://drive.google.com/file/d/1xN_CE9FrkixDD7wcLjWFUizh-xZSzH-_/preview',
    'https://drive.google.com/file/d/15sm_hKqPHhtybZ3e7dy69He11ZAIRGWU/preview',
    'https://drive.google.com/file/d/1XpETo_xa5zxsvFdddvSoU9L4NrX-h6wp/preview',
    'https://drive.google.com/file/d/1O6UgWp2-VoqxpDAUhHU8VaUkPDomWx6y/preview',
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevVideo = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const nextVideo = () => {
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto py-20">
        <Fade direction="up" triggerOnce>
          <h1 className="text-5xl text-theme-blue text-center font-bold mb-12">
            Company Events and Activities
          </h1>
        </Fade>

        <Fade direction="up" triggerOnce>
          <div className="flex justify-center relative">
            <div className="w-full md:w-3/4 lg:w-1/2 aspect-video rounded-lg overflow-hidden shadow-2xl border border-gray-200">
              <iframe
                src={videos[currentIndex]}
                className="w-full h-full"
                allow="autoplay"
                title={`Showcase Video ${currentIndex + 1}`}
              />
            </div>

            <button
              type="button"
              onClick={prevVideo}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-theme-blue p-2 rounded-full shadow-md"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              type="button"
              onClick={nextVideo}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-theme-blue p-2 rounded-full shadow-md"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </Fade>

        <div className="flex justify-center mt-6 space-x-2">
          {videos.map((video, index) => (
            <button
              type="button"
              key={video} // ✅ use video URL as unique key
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full ${
                currentIndex === index ? 'bg-theme-blue' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
