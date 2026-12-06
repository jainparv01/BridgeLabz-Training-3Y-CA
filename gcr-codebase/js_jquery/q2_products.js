$(function () {
  // Clicking a card highlights it; clicking an out-of-stock card warns the user.
  $(".product").on("click", function (event) {
    if ($(event.target).closest(".favorite").length) return;
    $(this).toggleClass("highlight");
    if ($(this).data("stock") === "out") alert("Sorry, this product is currently out of stock.");
  });

  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // Favorite buttons toggle their selected state independently of the card.
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
    $(this).text($(this).hasClass("selected") ? "♥" : "♡");
  });
});