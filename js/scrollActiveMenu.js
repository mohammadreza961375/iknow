$(document).ready(function () {
  var $navigationLinks = $(".main_menu ul li a.iknow_tm_full_link");
  var $sections = $(".iknow_tm_mainpart_new_2 > div[id]");
  var offsetValue = 80;

  function activateMenuItem(sectionId) {
    $navigationLinks.removeClass("active");
    $navigationLinks.filter('a[href="#' + sectionId + '"]').addClass("active");
  }

  $(window).on("scroll", function () {
    var scrollPos = $(this).scrollTop();

    $sections.each(function () {
      var $section = $(this);
      var sectionId = $section.attr("id");

      if ($section.length > 0) {
        var sectionTop = $section.offset().top - offsetValue;
        var sectionBottom = sectionTop + $section.outerHeight();

        if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
          activateMenuItem(sectionId);
        }
      }
    });

    if ($sections.length > 0 && scrollPos < $sections.first().offset().top) {
      activateMenuItem($sections.first().attr("id"));
    }
  });

  $navigationLinks.on("click", function (e) {
    e.preventDefault();
    var target = $(this).attr("href");
    var $targetSection = $(target);

    if ($targetSection.length && $targetSection.offset()) {
      $("html, body").animate({
        scrollTop: $targetSection.offset().top - offsetValue
      }, 700);
    }
  });

  $(window).trigger("scroll");
});