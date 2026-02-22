import { useScroll, useTransform, motion, useSpring, useMotionValueEvent } from 'motion/react';
import React, { useRef, useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

// Add global type for AI Studio
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export default function ScrollyTellingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoUrl, setVideoUrl] = useState("https://cdn.pixabay.com/video/2022/10/04/133534-757041764_large.mp4");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStatus, setGenerationStatus] = useState("");
  
  // Track scroll progress within this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth out the scroll progress for the video scrubbing
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100 });

  // Animations for the container expansion
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.2], ["2rem", "0rem"]);
  
  // Text animations
  const text1Opacity = useTransform(scrollYProgress, [0.1, 0.25, 0.35], [0, 1, 0]);
  const text1Y = useTransform(scrollYProgress, [0.1, 0.35], [50, -50]);
  
  const text2Opacity = useTransform(scrollYProgress, [0.4, 0.55, 0.65], [0, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.4, 0.65], [50, -50]);
  
  const text3Opacity = useTransform(scrollYProgress, [0.7, 0.85, 0.95], [0, 1, 0]);
  const text3Y = useTransform(scrollYProgress, [0.7, 0.95], [50, -50]);

  // Sync video time with scroll
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (videoRef.current && videoRef.current.duration && !isNaN(videoRef.current.duration)) {
      const startScroll = 0.1;
      const endScroll = 0.9;
      
      let videoProgress = 0;
      if (latest < startScroll) videoProgress = 0;
      else if (latest > endScroll) videoProgress = 1;
      else videoProgress = (latest - startScroll) / (endScroll - startScroll);
      
      videoRef.current.currentTime = videoProgress * videoRef.current.duration;
    }
  });

  const handleGenerateVideo = async () => {
    try {
      // Check for API Key
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
        // Assume success or retry needed, but proceed to try
      }

      setIsGenerating(true);
      setGenerationStatus("Initializing studio lighting...");

      // Initialize GenAI with the selected key (injected via process.env.API_KEY)
      // Note: In this environment, we use process.env.GEMINI_API_KEY if available, 
      // but for Veo/Paid models, we rely on the user-selected key which the platform handles.
      // We'll create a new instance to ensure we get the latest key.
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

      setGenerationStatus("Generating 4K luxury commercial (this may take 1-2 mins)...");

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-generate-preview',
        prompt: 'Cinematic close-up of a luxury serum bottle with 24k gold flakes suspended in it. The bottle is on a matte white marble surface in a minimalist clean ivory studio. Soft diffused natural lighting. Gold flakes have liquid brilliance. Elegant movement of the serum and flakes. High-end skincare commercial style, 4k resolution.',
        config: {
          numberOfVideos: 1,
          resolution: '1080p', // Veo preview supports 1080p
          aspectRatio: '16:9'
        }
      });

      // Poll for completion
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({operation: operation});
        setGenerationStatus("Rendering liquid gold physics...");
      }

      if (operation.response?.generatedVideos?.[0]?.video?.uri) {
        const downloadLink = operation.response.generatedVideos[0].video.uri;
        
        // Fetch the video through the proxy to handle auth headers if needed, 
        // or directly if it's a signed URL. Usually requires API key header.
        // For the preview, we can try setting it directly, but often we need to fetch blob.
        
        setGenerationStatus("Finalizing...");
        
        // We need to fetch it with the key
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': process.env.GEMINI_API_KEY || '',
          },
        });

        if (!response.ok) throw new Error("Failed to download video");

        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        setVideoUrl(objectUrl);
        setGenerationStatus("Complete");
      }

    } catch (error) {
      console.error("Video generation failed:", error);
      setGenerationStatus("Generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
      setTimeout(() => setGenerationStatus(""), 3000);
    }
  };

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-background-light">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Video Container */}
        <motion.div 
          style={{ scale, borderRadius }}
          className="relative w-full h-full overflow-hidden shadow-2xl bg-surface-cream"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            src={videoUrl}
            muted
            playsInline
            preload="auto"
            loop
          />
          
          {/* Light Overlay for text readability on bright video */}
          <div className="absolute inset-0 bg-white/10 pointer-events-none" />
          
          {/* Text Overlays - Dark Text for Light Theme */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-charcoal p-6">
            
            {/* Slide 1: The Texture */}
            <motion.div 
              style={{ opacity: text1Opacity, y: text1Y }}
              className="absolute max-w-2xl"
            >
              <h2 className="text-5xl md:text-7xl font-display font-light mb-6 tracking-tight text-charcoal">
                Liquid <span className="text-primary font-serif italic">Gold</span>
              </h2>
              <p className="text-xl md:text-2xl font-light text-stone-600 leading-relaxed">
                Suspended 24k flakes in a viscous, honey-like embrace.
              </p>
            </motion.div>

            {/* Slide 2: The Science */}
            <motion.div 
              style={{ opacity: text2Opacity, y: text2Y }}
              className="absolute max-w-2xl"
            >
              <h2 className="text-5xl md:text-7xl font-display font-light mb-6 tracking-tight text-charcoal">
                Molecular <span className="text-primary font-serif italic">Fusion</span>
              </h2>
              <p className="text-xl md:text-2xl font-light text-stone-600 leading-relaxed">
                Bio-active peptides penetrate deep, rebuilding structure from within.
              </p>
            </motion.div>

            {/* Slide 3: The Result */}
            <motion.div 
              style={{ opacity: text3Opacity, y: text3Y }}
              className="absolute max-w-2xl"
            >
              <h2 className="text-5xl md:text-7xl font-display font-light mb-6 tracking-tight text-charcoal">
                Eternal <span className="text-primary font-serif italic">Radiance</span>
              </h2>
              <p className="text-xl md:text-2xl font-light text-stone-600 leading-relaxed">
                A finish that mimics the golden hour, all day long.
              </p>
            </motion.div>

          </div>
          
          {/* Scroll Indicator */}
          <motion.div 
            style={{ opacity: useTransform(scrollYProgress, [0.9, 1], [1, 0]) }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/50"
          >
            <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-charcoal/50 to-transparent" />
          </motion.div>

          {/* Generator Button */}
          <div className="absolute top-6 right-6 z-50">
            <button 
              onClick={handleGenerateVideo}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest text-charcoal hover:bg-primary hover:text-white transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <span className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  Generate Luxury Video
                </>
              )}
            </button>
            {generationStatus && (
              <div className="absolute top-full right-0 mt-2 p-3 bg-charcoal text-white text-xs rounded-lg shadow-lg whitespace-nowrap">
                {generationStatus}
              </div>
            )}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
