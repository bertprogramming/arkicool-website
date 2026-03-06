/* eslint-disable linebreak-style */
/* eslint-disable react/jsx-filename-extension */
import React from "react";
import { Fade } from "react-awesome-reveal";

export default function Internship() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-16">
        <Fade direction="up" triggerOnce>
          <h2 className="text-4xl font-bold text-theme-blue text-center mb-12">
            Internship Program
          </h2>
        </Fade>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Architecture */}
          <Fade direction="up" delay={200} triggerOnce>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <iframe
                src="https://drive.google.com/file/d/1Wmp3TdSsoeQwPz7IqXGIOxYgRl1pZKb1/preview"
                width="100%"
                height="280"
                allow="autoplay"
                title="Architecture Internship"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-theme-purple">
                  Architecture Internship
                </h3>
              </div>
            </div>
          </Fade>

          {/* Engineering */}
          <Fade direction="up" delay={400} triggerOnce>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <iframe
                src="https://drive.google.com/file/d/1qd3375OgB0gNg7486KlKMc_HR0-WJkIP/preview"
                width="100%"
                height="280"
                allow="autoplay"
                title="Engineering Internship"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-theme-purple">
                  Engineering Internship
                </h3>
              </div>
            </div>
          </Fade>

          {/* Work Immersion */}
          <Fade direction="up" delay={600} triggerOnce>
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <iframe
                src="https://drive.google.com/file/d/1EBlCtQ5N2Ooe-qnn96GH1FW3RGaNVYQ4/preview"
                width="100%"
                height="280"
                allow="autoplay"
                title="Work Immersion Internship"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-theme-purple">
                  Work Immersion
                </h3>
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
