import React, { useEffect, useRef } from 'react';
import "./ImageLazyLoader.css"

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string; // the real source image goes here as data-src
  alt: string;
}

const LazyImage: React.FC<LazyImageProps> = ({ src = "data:image/gif;base64,R0lGODlhAQABAIABAEdJRgAAACwAAAAAAQABAAACAkQBAA==", alt, ...props }) => {
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              img.removeAttribute("data-lazy-slide");
              observer.unobserve(img);
            }
          }
        });
      });

      observer.observe(img);
    } else {
      let lazyloadThrottleTimeout: number | null = null;

      const lazyload = () => {
        if (lazyloadThrottleTimeout) {
          window.clearTimeout(lazyloadThrottleTimeout);
        }

        lazyloadThrottleTimeout = window.setTimeout(() => {
          const scrollTop = window.pageYOffset;
          if (img.offsetTop < window.innerHeight + scrollTop) {
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.classList.remove('lazy');
              img.removeAttribute("data-lazy-slide");
              removeEvents();
            }
          }
        }, 20);
      };

      const removeEvents = () => {
        document.removeEventListener('scroll', lazyload);
        window.removeEventListener('resize', lazyload);
        window.removeEventListener('orientationChange', lazyload);
      };

      document.addEventListener('scroll', lazyload);
      (window as Window).addEventListener('resize', lazyload);
      (window as Window).addEventListener('orientationChange', lazyload);

      lazyload(); // Run immediately in case already visible
    }
  }, [src]);

  return (
    <img
      ref={imgRef}
      data-src={src}
      alt={alt}
      data-lazy-slide={true}
      src={"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E"}
      className="lazy"
      {...props}
    />
  );
};

export default LazyImage;
