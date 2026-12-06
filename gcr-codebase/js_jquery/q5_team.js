$(function () {
  // A manager's direct reports are the employee cards inside that manager's member list.
  $(".manager").on("click", function () {
    $(this).siblings(".members").children(".employee").toggleClass("highlight");
  });

  // .next() finds the contact paragraph immediately after an employee's name.
  $(".employee").hover(
    function () { $(this).children(".contact").first().stop(true, true).slideDown(120); },
    function () { $(this).children(".contact").first().stop(true, true).slideUp(120); }
  );

  // .children() changes only the immediate team container for the selected department.
  $(".department-title").on("click", function () {
    $(this).parent().children(".team").children(".employee").css("background-color", "#e5f5e9");
  });

  $("#randomEmployee").on("click", function () {
    const $employees = $(".employee").has(".contact");
    const $chosen = $employees.eq(Math.floor(Math.random() * $employees.length));
    $employees.removeClass("highlight");
    // .parent() locates the chosen employee's sibling group.
    $chosen.parent().children(".employee").addClass("highlight");
  });

  $("#collapseTeam").on("click", function () {
    // .parent() identifies each department; .find() reaches all nested team members.
    $(".department").each(function () {
      const $team = $(this).find(".team");
      $team.toggle();
    });
  });
});