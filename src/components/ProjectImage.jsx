import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

// Shows the project image, or a clean placeholder if none is set/fails to load.
export function ProjectImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);
  const showPlaceholder = !src || failed;

  if (showPlaceholder) {
    return (
      <div className={`project-image project-image--placeholder ${className}`}>
        <ImageIcon size={32} aria-hidden="true" />
      </div>
    );
  }

  return (
    <img src={src} alt={alt} className={`project-image ${className}`} onError={() => setFailed(true)} loading="lazy" />
  );
}

export default ProjectImage;
