
Dropzone.autoDiscover = false;

$(document).ready(function () {
    $.each($('.slider-fast'), function () {
        $(this).slick({
            infinite: false,
            slidesToShow: 6,
            slidesToScroll: 1,
            // variableWidth: true,
            dots: false,
            prevArrow: '<a href="#" class="prev-button-big"></a>',
            nextArrow: '<a href="#" class="next-button-big"></a>',
            appendArrows: $(this).parents('.slider__wrap').find('.container-arrows')
        });
    });
    
    
    $.each($('.slider-banner'), function () {
        $(this).slick({
            infinite: true,
            // fade: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: true,
            arrows:false,
            autoplay: true,
            prevArrow: '<a href="#" class="prev-button-big"></a>',
            nextArrow: '<a href="#" class="next-button-big"></a>',
            appendArrows: $(this).parents('.slider__wrap').find('.container-arrows')
        });
    });
    
    $('.more-link ').on('click', function () {
        $(this).parents('.service-block').addClass('show-more');
    });
    
    
    
    if ($('#dropzone-photo').length) {
        
        let dropzone = new Dropzone("#dropzone-photo", {
            url: '/file/post',
            addRemoveLinks: true,
            maxFilesize: 1,
            maxFiles: 5,
            acceptedFiles: ".jpg, .png, .jpeg, .bmp, .gif",
            // init: function () {
            //     this.on("error", function (file, message) {
            //         console.log(message);
            //         this.removeFile(file);
            //     })}
        });
    }
        
    if ($('#dropzone-file').length) {
        let dropzoneFile = new Dropzone("#dropzone-file", {
            url: '/file/post',
            addRemoveLinks: true,
            maxFilesize: 1,
            maxFiles: 5,
            acceptedFiles: ".jpg, .png, .jpeg, .bmp, .gif",
            
        });
}

    
});
