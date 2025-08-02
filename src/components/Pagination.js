import React from 'react';
import './Pagination.css';

function Pagination({ currentPage, totalPages, onPageChange }) {
  const pages = Array.from({ length: totalPages }, (_, i) => i);

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="pagination">
      {pages.map(pageNumber => (
        <button
          key={pageNumber}
          className={`page-item ${pageNumber === currentPage ? 'active' : ''}`}
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;