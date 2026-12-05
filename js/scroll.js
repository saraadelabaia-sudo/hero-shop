$(function () {
    const $window = $(window);
    const $upButton = $("#upButton");


    function toggleUpButton() {
        if ($window.scrollTop() >= 250) {
            $upButton.stop(true, true).fadeIn(200);
        } else {
            $upButton.stop(true, true).fadeOut(200);
        }
    }

    $window.on("scroll", toggleUpButton);
    toggleUpButton();

    // Smoothly return to the top.
    $upButton.on("click", function () {
        $("html, body").stop(true).animate({
            scrollTop: 0
        }, 350);
    });
});
