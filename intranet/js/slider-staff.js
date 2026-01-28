$.each($('.slider-staff'), function () {
  $(this).slick({
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    // variableWidth: true,
    dots: false,
    prevArrow: '<a href="#" class="prev-button-big"></a>',
    nextArrow: '<a href="#" class="next-button-big"></a>',
    appendArrows: $(this).parents('.slider__wrap').find('.container-arrows')
  });
});
