$(function () {
  const $courses = $(".course");
  const originalHtml = $courses.map(function () { return $(this).html(); }).get();

  function filterCourses() {
    const term = $("#search").val().trim().toLowerCase();
    let matched = 0;

    $courses.each(function (index) {
      const $course = $(this);
      // Restore original content before applying a fresh highlight.
      $course.html(originalHtml[index]);
      const text = $course.text().toLowerCase();
      const isMatch = !term || text.includes(term);
      $course.toggle(isMatch); // Hide courses that do not match.
      if (isMatch) {
        matched++;
        if (term) {
          const regex = new RegExp("(" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
          $course.find("h2, p").each(function () {
            const safeText = $("<div>").text($(this).text()).html();
            $(this).html(safeText.replace(regex, '<span class="match">$1</span>'));
          });
        }
      }
    });
    $("#count").text(matched + (matched === 1 ? " course found" : " courses found"));
  }

  // keyup provides real-time filtering as the visitor types.
  $("#search").on("keyup", filterCourses);
  $("#clear").on("click", function () {
    $("#search").val("");
    filterCourses();
    $("#search").trigger("focus");
  });
});