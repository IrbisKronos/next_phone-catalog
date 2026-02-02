export const getPaginationLinks = (pageCount: number, currentPage: number) => {
  const pages: number[] = [];

  if (pageCount <= 4) {
    for (let i = 1; i <= pageCount; i++) {
      pages.push(i);
    }

    return pages;
  }

  const showLeftDots = currentPage > 2;
  const showRightDots = currentPage < pageCount - 1;

  const first = 1;
  const last = pageCount;

  if (!showLeftDots && showRightDots) {
    // 1 2 ... N
    pages.push(1, 2, 0, last);
  } else if (showLeftDots && !showRightDots) {
    // 1 ... N-1 N
    pages.push(first, -1, last - 1, last);
  } else if (showLeftDots && showRightDots) {
    // 1 ... C ... N
    pages.push(first, -1, currentPage, 0, last);
  } else {
    for (let i = 1; i <= Math.min(4, pageCount); i++) {
      pages.push(i);
    }
  }

  return pages;
};
