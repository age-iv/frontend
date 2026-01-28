
$(document).ready(function () {
    
    /* Планирование отпусков */
    
    
    // $('.vacation-row__left').on('click', function () {
    //     var itemThumbs = $(this).attr('data-row'),
    //         blockThumbs = $('.vacation-row__right[data-row= \'' + itemThumbs + '\']');
    //         // blockText = $('.tabs__text--js[data-row= \'' + itemThumbs + '\']');
    //     $(this).addClass('first-active').siblings().removeClass('first-active');
    //     blockThumbs.addClass('first-active').siblings().removeClass('first-active');
    //     // blockText.addClass('active').siblings().removeClass('active');
    // });
    //
    
    // Горизонтальный свайп
    if ($('.vacation-column__right').length) {
        const slider = document.querySelector('.vacation-column__right');
        let isDown = false;
        let startX;
        let scrollLeft;
    
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            slider.classList.add('active');
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.classList.remove('active');
        });
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.classList.remove('active');
        });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 3; //scroll-fast
            slider.scrollLeft = scrollLeft - walk;
            // console.log(walk);
            // $('.vacation-head__right_test').scrollLeft(walk);
        
        });
    }
    //
    
    // Перемещение сотрудников в верх таблицы
    
    $(".vacation-column__name").click(function() {
        var name = $(this),
            nameParent = name.parent('.vacation-column__name__wrap'),
            itemThumbs = nameParent.parent('.vacation-row__left').attr('data-row'),
            position = nameParent.position(),
            trLeft = nameParent.parent('.vacation-row__left'),
            trRight = $('.vacation-row__right[data-row= \'' + itemThumbs + '\']');
        //первую не трогаем
        if(trLeft.index() === 0)
            return false;
        // анимация перемещения
        trLeft.css({
            position: "absolute",
            // display:"none",
            // opacity:'0',
            top: position.top
        }).animate({top:100}, (100 + (trLeft.index()+1)*20), function() {
            trLeft.css({
                position: "static",
                top: "auto",
                // opacity:'1',
    
                // display:"flex"
            });
            // перемещаем строку наверх 
            trLeft.parent().prepend(trLeft);
            trRight.parent().prepend(trRight);
        });
        return false;
    });
    
    
    // Вычисление ширины месяца
    
    var data = [
        {"month": 'январь', "monthLength": "31"},
        {"month": 'февраль', "monthLength": "28"},
        {"month": 'март', "monthLength": "30"},
        {"month": 'апрель', "monthLength": "31"},
        {"month": 'май', "monthLength": "30"},
        {"month": 'июнь', "monthLength": "31"},
        {"month": 'июль', "monthLength": "30"},
        {"month": 'август', "monthLength": "31"},
        {"month": 'сентябрь', "monthLength": "30"},
        {"month": 'октябрь', "monthLength": "31"},
        {"month": 'ноябрь', "monthLength": "30"},
        {"month": 'декабрь', "monthLength": "31"}
    ];

    $.each(data, function(i, item) {
        // console.log(item.month + item.monthLength);
    });
    var monthDay = $('.vacation-table_week .vacation-column__day').width(),
        monthWidth = monthDay * 31,
        monthWrap = $('.vacation-table_week .vacation-head__month__wrap'),
        monthWeekWidth = monthWidth / 5,
        monthWeekWidthDay = $('.vacation-head__day_week');
        
        monthWrap.css({
            width:monthWidth
        });
        monthWeekWidthDay.css({
            width:monthWeekWidth
        })
    

    
    
    
    
    function widthBg(){
        var array = []
        $('.vacation-column__day_total').each(function() {
            var itemDayTotal = $(this),
                itemDayTotalData = itemDayTotal.attr('data-vacation');
        
            array.push(itemDayTotalData)
            return array;
        
        });
        
        array = $.grep(array, function(v, k){
            return $.inArray(v ,array) === k;
        });
        $.each(array, function(i, val) {
            var itemDayTotalWrap = $('.vacation-total__right'),
                itemsDayTotal = itemDayTotalWrap.find(('.vacation-column__day_total[data-vacation= \'' + val + '\']')),
                firstDayTotal = itemsDayTotal.first(),
                siblingsDayTotal = itemsDayTotal,
                totalWidthTotal = (siblingsDayTotal.outerWidth() * siblingsDayTotal.length),
                daysBg = firstDayTotal.find('.vacation-column__day_bg')
    
    
            daysBg.css({
                width: totalWidthTotal
            })
        });
    
    }
    
    widthBg()
        
    
    function widthBgWeek(){
        var array = []
        $('.vacation-column__day_full').each(function() {
            var itemDayTotal = $(this),
                itemDayTotalData = itemDayTotal.attr('data-fullWeek');
        
            array.push(itemDayTotalData)
            return array;
        
        });
        
        array = $.grep(array, function(v, k){
            return $.inArray(v ,array) === k;
        });
        $.each(array, function(i, val) {
            var itemDayTotalWrap = $('.vacation-row__right'),
                itemsDayTotal = itemDayTotalWrap.find(('.vacation-column__day_full[data-fullWeek= \'' + val + '\']')),
                firstDayTotal = itemsDayTotal.first(),
                siblingsDayTotal = itemsDayTotal,
                totalWidthTotal = (siblingsDayTotal.outerWidth() * siblingsDayTotal.length),
                daysBg = firstDayTotal.find('.vacation-column__week_bg'),
                daysBgLine = firstDayTotal.find('.vacation-column__week_bg-line')
    
            daysBg.css({
                width: totalWidthTotal
            })
            daysBgLine.css({
                width: totalWidthTotal
            })
        });
    
    }
    
    widthBgWeek()
    
    $('.vacation-column__day_full')
        .mouseover(function() {
            var itemDay = $(this).attr('data-vacation'),
                itemWidth = $('.vacation-column__day_full').width(),
                firstDay = $(this).siblings('.vacation-column__day_full[data-vacation= \'' + itemDay + '\']').first(),
                lastDay = $(this).siblings('.vacation-column__day_full[data-vacation= \'' + itemDay + '\']').last(),
                firstDayPosition = firstDay.position(),
                lastDayPosition = lastDay.position() ,
                diffLeftPosition = lastDayPosition.left - firstDayPosition.left,
                tooltip = $('.tooltip-block'),
                siblingsDay = $(this).siblings('.vacation-column__day_full[data-vacation= \'' + itemDay + '\']'),
                totalWidth = (siblingsDay.outerWidth() * siblingsDay.length) + itemWidth;

            $(this).parents('.vacation-column__overflow').addClass('hover-row');
            tooltip.css({
                    // position: "static",
                    top: firstDayPosition.top + 55,
                    left: firstDayPosition.left + (diffLeftPosition / 2),
                    // marginLeft: -34
                    marginLeft: -64
            })
            if(firstDayPosition.left < 20){
                tooltip.css({
                    left: 0,
                    marginLeft:0
                })
            }
    
        })
        .mouseout(function() {
            $(this).removeClass('hover');
            $(this).parents('.vacation-column__overflow').removeClass('hover-row');
    
        });
    
    
    /// test
    if ($('.vacation-column__right').length) {
        const slider2 = document.querySelector('.vacation-column__right');
    
        slider2.addEventListener('mousemove', (e) => {
            let $variable = $(".vacation-column__right").scrollLeft();
            $('.vacation-head__right_fixed').scrollLeft($variable);
        });
    
        $(window).scroll(function () {
            $('.vacation-table').toggleClass('vacation-head-show', $(this).scrollTop() > 900);
        });
    }
    
    // тестовые скрипты
    
    $('.vacation__head-switch').on('click', function () {
        setTimeout(function(){
            widthBg()
        }, 100);
        
    });
    
    var vacationTable = $('.vacation-table');
    $('.vacation__head-switch_days').on('click', function () {
        vacationTable.removeClass('vacation-table_week')
        vacationTable.removeClass('vacation-table_week_month')
        vacationTable.addClass('vacation-table_days')

    });
    $('.vacation__head-switch_weeks').on('click', function () {
        vacationTable.removeClass('vacation-table_days')
        vacationTable.removeClass('vacation-table_week_month')
        vacationTable.addClass('vacation-table_week')

    });
    $('.vacation__head-switch_years').on('click', function () {
        vacationTable.removeClass('vacation-table_days')
        vacationTable.addClass('vacation-table_week_month')
        vacationTable.addClass('vacation-table_week')

    });
});
