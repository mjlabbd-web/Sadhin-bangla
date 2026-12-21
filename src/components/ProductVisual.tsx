import { useState } from 'react';
import { Package } from 'lucide-react';

interface ProductVisualProps {
  src: string;
  alt: string;
  brand: string;
}

export function ProductVisual({ src, alt, brand }: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative w-full aspect-[4/3] bg-[var(--bg-studio)] overflow-hidden flex items-center justify-center select-none">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[var(--text-muted)]">
          <Package className="w-10 h-10 mb-2 opacity-60" aria-hidden="true" />
          <span className="font-latin text-sm font-semibold">{brand}</span>
        </div>
      )}
    </div>
  );
}
