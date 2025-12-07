// public/js/main.js

// Convert "2025-12-05" -> "5th December 2025"
function formatDateWord(dateStr) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const dateObj = new Date(year, month - 1, day);

  const dayNum = dateObj.getDate();
  const monthName = dateObj.toLocaleString("en-GB", { month: "long" });
  const yearNum = dateObj.getFullYear();

  let suffix = "th";
  if (dayNum % 10 === 1 && dayNum !== 11) suffix = "st";
  else if (dayNum % 10 === 2 && dayNum !== 12) suffix = "nd";
  else if (dayNum % 10 === 3 && dayNum !== 13) suffix = "rd";

  return `${dayNum}${suffix} ${monthName} ${yearNum}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const daySelect = document.getElementById("day-select");
  const rows = document.querySelectorAll("#weather-table tbody tr[data-day]");

  if (!daySelect || rows.length === 0) return;

  // 1) Format dropdown option labels: "YYYY-MM-DD" -> "5th December 2025"
  Array.from(daySelect.options).forEach((opt) => {
    opt.textContent = formatDateWord(opt.value);
  });

  // 2) Format first column in each row: "YYYY-MM-DD HH:MM" -> "5th December 2025 - 01:00"
  rows.forEach((row) => {
    const day = row.getAttribute("data-day");          // "YYYY-MM-DD"
    const firstCell = row.querySelector("td:first-child");
    if (!firstCell) return;

    // original text from EJS: "YYYY-MM-DD HH:MM"
    const parts = firstCell.textContent.trim().split(" ");
    const timePart = parts[1] || "";                   // "HH:MM"
    const prettyDay = formatDateWord(day);

    firstCell.textContent = timePart
      ? `${prettyDay} - ${timePart}`                   // "5th December 2025 - 01:00"
      : prettyDay;
  });

  // 3) Filter rows by selected day
  function filterRows() {
    const selectedDay = daySelect.value;
    rows.forEach((row) => {
      row.style.display = row.getAttribute("data-day") === selectedDay ? "" : "none";
    });
  }

  daySelect.addEventListener("change", filterRows);
  filterRows(); // initial filter when page loads
});
