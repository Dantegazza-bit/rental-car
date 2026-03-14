"use client";

import { useCarsStore } from "@/store/carsStore";
import styles from "./LoadMoreButton.module.css";

export default function LoadMoreButton() {
  const { loadMore, page, totalPages, loading } = useCarsStore();

  if (page >= totalPages) return null;

  return (
    <button
      type="button"
      className={styles.button}
      onClick={loadMore}
      disabled={loading}
    >
      {loading ? "Loading..." : "Load more"}
    </button>
  );
}