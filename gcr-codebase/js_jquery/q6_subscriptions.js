$(function () {
  function showMessage(message) {
    $("#message").stop(true, true).text(message).hide().fadeIn(150);
  }

  function subscribeHandler() {
    const $button = $(this);
    $button.closest("li").attr("data-subscribed", "true");
    $button.text("Unsubscribe").removeClass("subscribe").addClass("unsubscribe");
    showMessage("Notifications enabled for " + $button.siblings(".topic").text() + ".");
  }

  function unsubscribeHandler() {
    const $button = $(this);
    $button.closest("li").attr("data-subscribed", "false");
    $button.text("Subscribe").removeClass("unsubscribe").addClass("subscribe");
    showMessage("Notifications disabled for " + $button.siblings(".topic").text() + ".");
  }

  // Delegated .on() supports buttons added after the page has loaded.
  $("#topicList").on("click", ".subscribe", subscribeHandler);
  $("#topicList").on("click", ".unsubscribe", unsubscribeHandler);

  $("#addTopic").on("click", function () {
    const topic = $("#topicInput").val().trim();
    if (!topic) { showMessage("Enter a topic name first."); return; }
    const $item = $("<li>").attr("data-subscribed", "false");
    $("<span>").addClass("topic").text(topic).appendTo($item);
    $("<button>").addClass("subscribe").text("Subscribe").appendTo($item);
    $("<button>").addClass("remove").text("Remove").appendTo($item);
    $("#topicList").append($item);
    $("#topicInput").val("");
    showMessage("Added topic: " + topic + ".");
  });

  // .off() detaches the delegated remove handler before it is attached again.
  $("#topicList").off("click", ".remove").on("click", ".remove", function () {
    const topic = $(this).siblings(".topic").text();
    $(this).closest("li").remove();
    showMessage("Removed subscription topic: " + topic + ".");
  });
});