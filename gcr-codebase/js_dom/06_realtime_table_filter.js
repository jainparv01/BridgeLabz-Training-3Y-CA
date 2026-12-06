// Assignment 6: Real-Time Table Filter
// Required HTML: input#studentSearch, table#studentTable with tbody,
// and an element#noResults for the "No results found" message.

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("studentSearch");
  const table = document.getElementById("studentTable");
  const noResults = document.getElementById("noResults");

  if (!searchInput || !table || !noResults) {
    console.error("Required elements: #studentSearch, #studentTable, #noResults");
    return;
  }

  const rows = Array.from(table.querySelectorAll("tbody tr"));

  function filterStudents() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    rows.forEach((row) => {
      const matches = row.textContent.toLowerCase().includes(searchTerm);
      row.hidden = !matches;
      if (matches) visibleCount++;
    });

    noResults.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", filterStudents);
  filterStudents();
});
