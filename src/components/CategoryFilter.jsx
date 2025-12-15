"use client";

import { motion } from "framer-motion";

export function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="d-flex justify-content-center gap-2 flex-wrap category-bar mb-4">
      {categories.map(cat => (
        <motion.button
          key={cat}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300 }}
          className={active === cat ? "active-cat" : ""}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
}
