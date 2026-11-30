"use client";

import { useState } from "react";
import Image from "next/image";
import type { Certificate } from "../lib/getCertificates";

interface Job {
  title: string;
  company: string;
  duration: string;
  location?: string;
  tags: string[];
}

interface Props {
  certificates: Certificate[];
  jobs: Job[];
}

export default function CertificatesExperienceToggle({
  certificates,
  jobs,
}: Props) {
  const [activeTab, setActiveTab] = useState<"certificates" | "experience">(
    "certificates"
  );
  const [showTags, setShowTags] = useState(false);
  const featured = certificates.filter((cert) => cert.featured);
  const others = certificates.filter((cert) => !cert.featured);

  return (
    <div className="space-y-4">
      {/* Tab Navigation */}
      <div className="flex gap-6 border-b border-slate-700 justify-center">
        <button
          onClick={() => setActiveTab("certificates")}
          className={`uppercase text-sm tracking-widest font-medium pb-3 transition-colors relative ${
            activeTab === "certificates"
              ? "text-sky-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          Certificates
          {activeTab === "certificates" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab("experience")}
          className={`uppercase text-sm tracking-widest font-medium pb-3 transition-colors relative ${
            activeTab === "experience"
              ? "text-sky-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          Experience
          {activeTab === "experience" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400"></div>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="min-h-[400px]">
        {activeTab === "certificates" ? (
          <div className="space-y-6">
            <div className="space-y-3">
              {featured.map((cert) => (
                <a
                  key={cert.href}
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-[#1f2937] bg-[#161b22] p-3 text-slate-200 transition-colors hover:border-sky-500 hover:text-sky-400"
                >
                  <Image
                    src={cert.src}
                    alt=""
                    width={72}
                    height={72}
                    className="h-[72px] w-[72px] flex-shrink-0 object-contain"
                    unoptimized
                  />
                  <span className="text-sm font-medium">{cert.alt}</span>
                </a>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              {others.map((cert) => (
                <a
                  key={cert.href}
                  href={cert.href}
                  title={cert.alt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex justify-center transition-transform duration-300 ease-out hover:scale-110"
                >
                  <Image
                    src={cert.src}
                    alt={cert.alt}
                    width={88}
                    height={88}
                    className="h-[88px] w-[88px] object-contain"
                    unoptimized
                  />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-start">
              <button
                onClick={() => setShowTags((prev) => !prev)}
                className="bg-[#1e293b] text-sky-400 text-xs px-2 py-1 rounded-md font-medium transition-colors duration-300 hover:bg-sky-500 hover:text-white"
              >
                {showTags ? "Hide Tags" : "Show Tags"}
              </button>
            </div>
            {jobs.map((job, index) => (
              <div
                key={index}
                className="transition-transform duration-300 ease-out transform hover:scale-105"
              >
                <p className="text-sm text-slate-400">{job.duration}</p>
                <h4 className="font-semibold text-white">
                  {job.title} · {job.company}
                </h4>
                {job.location && (
                  <p className="text-xs text-slate-500">{job.location}</p>
                )}
                {showTags && (
                  <div className="flex flex-wrap mt-2 gap-2">
                    {job.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-[#1e293b] text-sky-400 text-xs px-2 py-1 rounded-md font-medium transition-opacity duration-300 hover:opacity-80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
