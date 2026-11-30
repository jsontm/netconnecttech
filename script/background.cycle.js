var currentImageIndex = -1;
var imageIds = new Array();
var fadeSpeed;
var SCALING_MODE_NONE = 0;
var SCALING_MODE_STRETCH = 1;
var SCALING_MODE_COVER = 2;
var SCALING_MODE_CONTAIN = 3;
$.fn.backgroundCycle = function(options) {
    var settings = $.extend({
        imageUrls: [],
        duration: 5000,
        fadeSpeed: 1000,
        backgroundSize: SCALING_MODE_NONE
    }, options);
    fadeSpeed = settings.fadeSpeed;
    var marginTop = this.css('margin-top');
    var marginRight = this.css('margin-right');
    var marginBottom = this.css('margin-bottom');
    var marginLeft = this.css('margin-left');
    if (!this.is("body")) {
        this.css({
            position: 'relative'
        })
    }
    var contents = $(document.createElement('div'));
    var children = this.children().detach();
    contents.append(children);
    imageIds = new Array();
    for (var i = 0; i < settings.imageUrls.length; i++) {
        var id = 'bgImage' + i;
        var src = settings.imageUrls[i];
        var cssClass = 'cycle-bg-image';
        var image = $(document.createElement('div'));
        image.attr('id', id);
        image.attr('class', cssClass);
        var sizeMode;
        switch (settings.backgroundSize) {
            default: sizeMode = settings.backgroundSize;
            break;
            case SCALING_MODE_NONE:
                    sizeMode = 'auto';
                break;
            case SCALING_MODE_STRETCH:
                    sizeMode = '100% 100%';
                break;
            case SCALING_MODE_COVER:
                    sizeMode = 'cover';
                break;
            case SCALING_MODE_CONTAIN:
                    sizeMode = 'contain';
                break
        }
        image.css({
            'background-image': "url('" + src + "')",
            'background-repeat': 'no-repeat',
            'background-size': sizeMode,
            '-moz-background-size': sizeMode,
            '-webkit-background-size': sizeMode,
            position: 'absolute',
            left: marginLeft,
            top: marginTop,
            right: marginRight,
            bottom: marginBottom
        });
        this.append(image);
        imageIds.push(id)
    }
    contents.css({
        position: 'absolute',
        left: marginLeft,
        top: marginTop,
        right: marginRight,
        bottom: marginBottom
    });
    this.append(contents);
    $('.cycle-bg-image').hide();
    $('#' + imageIds[0]).show();
    setInterval(cycleToNextImage, settings.duration)
};

function cycleToNextImage() {
    var previousImageId = imageIds[currentImageIndex];
    currentImageIndex++;
    if (currentImageIndex >= imageIds.length) {
        currentImageIndex = 0
    }
    var options = {
        duration: fadeSpeed,
        queue: !1
    };
    $('#' + previousImageId).fadeOut(options);
    $('#' + imageIds[currentImageIndex]).fadeIn(options)
}
    $(function() {
        var $elements = $('.animateBlock.notAnimated'); //contains all elements of nonAnimated class
        var $window = $(window);
        $window.on('scroll', function(e) {
          $elements.each(function(i, elem) { //loop through each element
            if ($(this).hasClass('animated')) // check if already animated
              return;
            animateMe($(this));
          });
        });
      });

      function animateMe(elem) {
        var winTop = $(window).scrollTop(); // calculate distance from top of window
        var winBottom = winTop + $(window).height();
        var elemTop = $(elem).offset().top; // element distance from top of page
        var elemBottom = elemTop + $(elem).height();
        if ((elemBottom <= winBottom) && (elemTop >= winTop)) {
          // exchange classes if element visible
          $(elem).removeClass('notAnimated').addClass('animated');
        }
      };
