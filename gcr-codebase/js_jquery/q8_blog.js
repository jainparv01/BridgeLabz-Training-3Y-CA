$(function () {
  let postNumber = 6;

  $("#addPost").on("click", function () {
    $("#posts").append(
      $("<article>").addClass("post").append(
        $("<h2>").text("New Blog Post " + postNumber),
        $("<p>").text("This post was dynamically appended to the end of the list.")
      )
    );
    postNumber++;
  });

  $("#prependPost").on("click", function () {
    const $featured = $("<article>").addClass("post featured").append(
      $("<h2>").text("Featured: jQuery Tips"),
      $("<p>").text("A featured post is inserted at the beginning of the list.")
    );
    $("#posts").prepend($featured);
  });

  $("#removePost").on("click", function () {
    $("#posts .post").last().remove();
  });

  $("#addTag").on("click", function () {
    const $firstPost = $("#posts .post").first();
    // .before() and .after() place tag elements around the post content.
    $firstPost.find("h2").before($("<span>").addClass("tag").text("New"));
    $firstPost.find("p").after($("<span>").addClass("tag").text("jQuery"));
  });

  $("#highlight").on("click", function () {
    $("#posts .post").removeClass("featured");
    $("#posts .post").filter(function () {
      return /javascript|jquery|web development/i.test($(this).text());
    }).addClass("featured");
  });
});