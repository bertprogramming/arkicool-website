/* eslint-disable linebreak-style */
/* eslint-disable react/jsx-filename-extension */
/* eslint-disable import/extensions */
import React from "react";
import { Fade } from "react-awesome-reveal";

export default function VideoShowcase() {
  return (
    <div className="bg-gray-50 py-20">
      <Fade direction="up" triggerOnce>
        <div className="flex justify-center">
          <div className="w-full md:w-3/4 lg:w-1/2 aspect-video rounded-lg overflow-hidden shadow-2xl border border-gray-200">
            <iframe
              src="https://drive.google.com/file/d/1IG9kda493xcEa_8T94JbEERxPNHUpmku/preview"
              className="w-full h-full"
              allow="autoplay"
              title="Showcase Video"
            />
          </div>
        </div>
      </Fade>
    </div>
  );
}
