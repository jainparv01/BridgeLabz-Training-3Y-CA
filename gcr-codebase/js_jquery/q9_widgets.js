// jq1 (jQuery 3.6.4) controls the carousel and active-widget highlighting.
jq1(function () {
  const slides = [
    "Slide 1: Welcome to the dashboard",
    "Slide 2: Track your latest activity",
    "Slide 3: Explore your learning progress",
    "Slide 4: Check upcoming events",
    "Slide 5: Keep up the good work"
  ];
  let slideIndex = 0;

  jq1("#nextSlide").on("click", function () {
    slideIndex = (slideIndex + 1) % slides.length;
    jq1("#slideText").text(slides[slideIndex]);
  });

  jq1(".widget").on("click", function () {
    jq1(".widget").removeClass("active");
    jq1(this).addClass("active");
  });
});

// jq2 (jQuery 3.7.1) independently controls notification modal and tooltips.
jq2(function () {
  jq2("#openModal").on("click", function () {
    jq2("#modal").css("display", "flex").hide().fadeIn(180);
  });
  jq2("#closeModal, #modal").on("click", function (event) {
    if (event.target === this || event.target.id === "closeModal") {
      jq2("#modal").fadeOut(180);
    }
  });

  jq2("[data-tooltip]").on("mouseenter", function () {
    jq2(this).attr("title", jq2(this).attr("data-tooltip"));
  });
});