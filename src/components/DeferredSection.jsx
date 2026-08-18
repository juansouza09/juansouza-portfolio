/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";

const DeferredSection = ({
  children,
  fallback = null,
  rootMargin = "300px 0px",
  sectionId,
}) => {
  const containerRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || shouldRender) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        setShouldRender(true);
        observer.disconnect();
      },
      { rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [rootMargin, shouldRender]);

  return (
    <div ref={containerRef} id={shouldRender ? undefined : sectionId}>
      {shouldRender ? children : fallback}
    </div>
  );
};

export default DeferredSection;
