import { useState } from 'react'

// Lazy image with shimmer placeholder + blur-up feel.
export default function ImageCard({ src, alt, className = '', imgClassName = '', ratio = 'aspect-[4/5]' }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-blush dark:bg-[#2a2124] ${ratio} ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-blush via-champagne/40 to-blush dark:from-[#2a2124] dark:via-[#3a2d30] dark:to-[#2a2124]" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  )
}
