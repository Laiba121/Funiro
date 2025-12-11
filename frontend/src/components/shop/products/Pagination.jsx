import { useEffect, useCallback } from "react";

export default function Pagination({ hasMore, onLoadMore }) {
  const handleScroll = useCallback(() => {
    if (!hasMore) return;

    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    if (scrollTop + windowHeight >= fullHeight - 100) {
      onLoadMore();
    }
  }, [hasMore, onLoadMore]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return null;
}
