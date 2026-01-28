


jQuery(document).ready(function () {
    
    $('.modal-open').modal('show');
    
    $('.search-header').focus(function () {
        $(this).parents('.search-header__wrap').addClass('in-visible');
        $('.body').addClass('search-open');
    });
    
    
    $('.select, .select-form, .input-radio, .input-checkbox, .forum-select select').styler();
    
    $('.active-js').on('click', function () {
        $(this).addClass('active').siblings().removeClass('active');
    });
    
    
    $('.active-toggle-js').on('click', function () {
        $(this).toggleClass('active');
    });


/// mask
    $('.input-passport').mask('99 99 999999');
    
    $('.input-phone').mask('+7 (999) 999 - 99 - 99');
    
    $('.input-index').mask('999999');
    
    $(".accord-minus").on('click', function (e) {
        e.preventDefault();
        $(this).closest(".accordion-wrap-js").removeClass('active')
        $(this).siblings('.accordion-block').slideUp(350);
    });
    
    
    $(".clear-button").on('click', function (e) {
        e.preventDefault();
        $(this).parents('.input-wrap').find('.input-form_search').val('');
        $(this).parents('.input-wrap').removeClass('clear')
    });
    $(".input-form_search").on('input', function () {
        var $this = $(this);
        var val = $this.val();
        var parents = $this.parents('.input-wrap');
        
        if (val.length > 0) {
            parents.addClass('clear')
        } else {
            parents.removeClass('clear')
            
        }
    });
    
    
    $('.input-form_search').focus(function () {
        $('.search-results').addClass('in-visible');
    });
    $('.input-form_search').blur(function () {
        $('.search-results').removeClass('in-visible');
        
    });
    
    
    if ($('.input-form_search').val('')) {
        $(this).addClass('in-visible');
        
        
    } else {
        $(this).removeClass('in-visible')
        
        
    }
    
    // if ($('.search-header').val('')) {
    //
    // } else {
    //     console.log('unfocus');
    //
    // }
    //
    
    $(".slider-articles").slick({
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: true,
        arrows:false,
        // autoplay: true
    });
    
    $.each($('.slider-news'), function () {
        $(this).slick({
            infinite: false,
            slidesToShow: 5,
            slidesToScroll: 1,
            dots: false,
            prevArrow: '<a href="#" class="prev-button-big"></a>',
            nextArrow: '<a href="#" class="next-button-big"></a>',
            appendArrows: $(this).parents('.slider__wrap').find('.container-arrows'),
            responsive: [
                {
                    breakpoint: 991,
                    settings: {
                        infinite: true,
                        // variableWidth: true,
                        slidesToScroll: 2,
                        slidesToShow: 4,
    
                    },
                },
                {
                    breakpoint: 420,
                    settings: {
                        infinite: true,
                        slidesToScroll: 1,
                        variableWidth: true,
                        // slidesToShow: 2,
                    },
                },
            ],
            
        });
    });
    
    
    $.each($('.slider-forum'), function () {
        $(this).slick({
            infinite: false,
            slidesToShow: 4,
            slidesToScroll: 1,
            dots: false,
            prevArrow: '<a href="#" class="prev-button-big"></a>',
            nextArrow: '<a href="#" class="next-button-big"></a>',
            appendArrows: $(this).parents('.slider__wrap').find('.container-arrows'),
            responsive: [
                {
                    breakpoint: 991,
                    settings: {
                        infinite: true,
                        variableWidth: true,
                        slidesToScroll: 2,
                    },
                },
                {
                    breakpoint: 420,
                    settings: {
                        infinite: true,
                        slidesToScroll: 1,
                        variableWidth: true,
                    },
                },
            ],
        });
    });
    
    
    $.each($('.slider-content'), function () {
        $(this).slick({
            infinite: true,
            fade: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            arrows: false,
            dots: false,
            asNavFor: $(this).parents('.slider-content__wrap').find('.slider-content__nav'),
            responsive: [
                {
                    breakpoint: 991,
                    settings: {
                        centerMode: true,
                        dots: true,
                        fade: false,
                        variableWidth: true
                    }
                }
            
            ]
            
        });
    });
    
    
    $.each($('.slider-content__nav'), function () {
        $(this).slick({
            infinity: true,
            slidesToScroll: 1,
            slidesToShow: 9,
            asNavFor: $(this).parents('.slider-content__wrap').find('.slider-content'),
            focusOnSelect: true,
            arrows: true,
            prevArrow: '<a href="#" class="prev-button-big"></a>',
            nextArrow: '<a href="#" class="next-button-big"></a>',
            appendArrows: $(this).parents('.slider-content__wrap').find('.container-arrows-content')
    
        });
    });
    
    
    $('.tabs-item--js').on('click', function () {
        var itemThumbs = $(this).attr('data-thumb'),
            blockThumbs = $('.tabs__block--js[data-thumb= \'' + itemThumbs + '\']'),
            blockText = $('.tabs__text--js[data-thumb= \'' + itemThumbs + '\']');
        $(this).addClass('active').siblings().removeClass('active');
        blockThumbs.addClass('active').siblings().removeClass('active');
        blockText.addClass('active').siblings().removeClass('active');
    });
    
    
    $('.favorite-icon').on('click', function () {
        $('body').addClass('contacts-open');
    });
    
    $('.header-icon_forum').on('click', function () {
        $('body').addClass('forum-open');
    });
    
    $('.close-aside').on('click', function () {
        $('body').removeClass('contacts-open');
        $('body').removeClass('forum-open');
    });
    
    
    $('.accordion-title-js').on('click', function (e) {
        e.preventDefault();
        var $this = $(this);
        $this.next().slideToggle(350).closest('.accordion-wrap-js').toggleClass('open-accordion');
    });
        
    $('.accordion-title-vacant-js').on('click', function (e) {
        e.preventDefault();
        var $this = $(this);
        $this.parent('.accordion-title__wrap').next().slideToggle(350).closest('.accordion-wrap-js').toggleClass('open-accordion');
    });
    
    var mql = window.matchMedia('(max-width: 991px)');
    
    function screenTest(e) {
        if (e.matches) {
            
            $('.accordion-title-js_mob').on('click', function (e) {
                e.preventDefault();
                var $this = $(this);
                $this.next().slideToggle(350).closest('.accordion-wrap-js_mob').toggleClass('open-accordion');
            });
            $('.search-mob__close').on('click', function () {
                $(this).parents('.search-header__wrap').removeClass('in-visible')
            });
            
            $('.icon-search-close').on('click', function () {
                $(this).parents('.search-header__wrap').find('.search-header').val('');
            });
            
            
        } else {
            $('.icon-search-close').on('click', function () {
                $(this).parents('.search-header__wrap').removeClass('in-visible');
                $('.body').removeClass('search-open');
                
                
            });
        }
    }
    
    mql.addListener(screenTest);
    
    screenTest(mql);
    
    
    $('.select-multiple').multiselect({
        texts: {
            placeholder: 'Выбрать',
        },
        minHeight: 0
    });
    
    // Галлерея мемов
    
    $('[data-fancybox="gallery-item"]').fancybox({
        
        // Change open/close animation
        animationEffect: "fade",
        animationDuration: 330,
        
        // Change gallery item transition effect
        transitionEffect: 'fade',
        transitionDuration: 300,
        
        // Disable unnecessary modules
        thumbs: false,
        fullScreen: false,
        slideShow: false,
        
        // Disable vertical drag
        touch: {
            vertical: false
        },
        
        // Close only if clicked around quick-view area
        clickOutside: 'close',
        clickSlide: false,
        clickContent:false,
        
        // Custom template
        baseTpl:
            
            '<div class="fancybox-container qv-container" role="dialog" tabindex="-1">' +
            '<div class="fancybox-bg"></div>' +
            '<div class="fancybox-inner">' +
            '<button data-fancybox-prev title="{{PREV}}" class="fancybox-arrow fancybox-arrow--left" />' +
            '<button data-fancybox-next title="{{NEXT}}" class="fancybox-arrow fancybox-arrow--right" />' +
            '<button data-fancybox-close class="qv-close"></button>' +
            '<div class="fancybox-stage"></div>' +
            '</div>' +
            '</div>',
        
        // Add form inside modal
        beforeShow: function (instance, current, firstRun) {
            $(".fancybox-content #gallery-content-clone").remove();
            
        },
        afterShow: function (instance, current, firstRun) {
            
            // Remove any previously created form
            // $(".fancybox-content #gallery-content-clone").remove();
            
            // Get current product id
            var galleryID = current.opts.$orig.data('gallery-id');
            
            // Find product form
            var $galleryContent = $('#' + galleryID + '-content');
            
            // console.log('current', current)
            // console.log('current', current.$content)
            // console.log('instance.$refs.stage', instance.$refs.stage)
            
            // Clone form and add inside modal
            // $galleryContent.clone( true ).attr('id', 'gallery-content-clone').appendTo( instance.$refs.inner ).show();
            // setTimeout(function(){
            //     $galleryContent.clone(true).attr('id', 'gallery-content-clone').appendTo('.fancybox-content');
            //
            // }, 2000);
            $(".fancybox-content #gallery-content-clone").remove();
    
    
            $galleryContent.clone(true).attr('id', 'gallery-content-clone').appendTo('.fancybox-content').show();
        },
        
        
    });
    
    
    $('.deport-tooltip-bs').tooltip();
        
        
});







