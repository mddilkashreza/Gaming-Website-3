import React, { useState, useEffect, useRef } from 'react'
import illuText from '/image/illu-text.png';
import illuLogo from '/image/illu-logo.png';

const Hero = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    
    // Ensure video plays on mount
    const playVideo = async () => {
      try {
        if (videoRef.current) {
          videoRef.current.load(); // Force reload
          await videoRef.current.play();
          setIsVideoLoaded(true);
        }
      } catch (error) {
        console.log('Video autoplay failed:', error);
        setIsVideoLoaded(true); // Still mark as loaded even if autoplay fails
      }
    };

    // Preload images
    const img = new Image();
    img.src = illuText;
    img.onload = () => {
      setIsImageLoaded(true);
    };
    
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      if (isMounted) {
        playVideo();
      }
    }, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [isMounted]);

  // Handle video loaded data
  const handleVideoLoad = () => {
    setIsVideoLoaded(true);
  };

  return (
    <main className='relative w-full h-screen overflow-hidden flex
    justify-center mb-[10%]'>
      {/* Video Background */}
      <video
        ref={videoRef}
        src='/videos/hero.mp4'
       autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={handleVideoLoad}
        className='w-full h-[95%] object-cover absolute top-0 left-0 z-10'
        style={{ 
          opacity: isVideoLoaded ? 1 : 0,
          transition: 'opacity 0.5s ease-in-out'
        }}
      />
      
      {/* Loading overlay */}
      {(!isVideoLoaded || !isImageLoaded) && (
        <div className="absolute inset-0 bg-black flex items-center justify-center z-20">
          <div className="text-white text-xl animate-pulse">Loading Experience...</div>
        </div>
      )}

      {/* Content overlay */}
      <div className={`relative z-30 flex flex-col items-center justify-center h-full transition-opacity duration-700 ${isImageLoaded && isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <img 
          src={illuText} 
          alt="illu-text" 
          className='md:w-[30rem] w-[20rem] mb-4'
          onLoad={() => setIsImageLoaded(true)}
          style={{ 
            opacity: isImageLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out'
          }}
        />
        <h1 className='md:text-2xl text-xl font-bold text-white text-center tracking-wider'>
          Explore, Capture, Conquer
        </h1>
                <hr className="w-3/4 border-t-2 border-gray-700 my-4" />
         <button className=' h-10 px-16 bg-gradient-to-r
                from-purple-500 to-indigo-600 rounded-lg font-medium text-nowrap hover:opacity-70
                transition -all duration-300'>
                    PLAY NOW
                </button>
                <div className=' mt-4 flex items-center gap-5 text-3xl font-extrabold
                '>
                  <img
                  className='md:h-16 h-12'
                  src={illuLogo} alt="illu-logo" />ZERO
                </div>
                <p className='max-w-[80%] text-center text-[#babaff]'>
                  Notice: Illuvium Games are in Beta.
                  Participation involves risk. Read our full Disclaimer here.
                </p>
      </div>
      <div className='absolute bottom-40 lg:right-24 right-5 mt-24 animate-bounce hidden sm:inline-block '>
        <div className='flex flex-col items-center'>
          <div className='w-8 h-12 border-2 border-[#babaff] rounded-full 
          flex justify-center pt-1'>
            <div className='w-1 h-3 bg-[#babaff] rounded-full animate-pulse'>

            </div>
            <p className='text-[#babaff] mt-2'>Scroll Down</p>
          </div>
        </div>
      </div>
     <div className='absolute bottom-40 lg:right-24 right-5 animate-bounce z-50'>
  <div className='flex flex-col items-center'>
    <div className='w-8 h-12 border-2 border-[#babaff] rounded-full flex justify-center pt-1'>
      <div className='w-1 h-3 bg-[#babaff] rounded-full animate-pulse'></div>
    </div>
    <p className='text-[#babaff] mt-2'>Scroll Down</p>
  </div>
</div>

    </main>
  )
}

export default Hero
