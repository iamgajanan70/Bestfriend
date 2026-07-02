
var $win = $(window);
var clientWidth = $win.width();
var clientHeight = $win.height();

$(window).resize(function () {
    var newWidth = $win.width();
    var newHeight = $win.height();
    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

(function ($) {
    $.fn.typewriter = function () {
        this.each(function () {
            var $ele = $(this),
                str = $ele.html();
            $ele.html('');

            var tokens = str.match(/<[^>]+>|[\uD800-\uDBFF][\uDC00-\uDFFF]|./g) || [];
            var index = 0;
            var currentContent = '';

            function typeNext() {
                if (index >= tokens.length) {
                    $ele.html(currentContent);
                    return;
                }

                var token = tokens[index];
                index++;

                if (token.startsWith('<') && token.endsWith('>')) {
                    currentContent += token;
                    $ele.html(currentContent + '_');
                    typeNext();
                    return;
                }

                currentContent += token;
                $ele.html(currentContent + '_');

                var delay = 50;

                if (token === '.' || token === '!' || token === '?') {
                    delay = 700;
                }
                else if (token === ',' || token === ';' || token === '—' || token === '-' || token === ':') {
                    delay = 350;
                }
                else if (token === ' ') {
                    delay = 100;
                }

                if (delay === 50) {
                    delay += Math.floor(Math.random() * 25) - 10;
                }

                setTimeout(typeNext, delay);
            }

            typeNext();
        });
        return this;
    };
})(jQuery);

function timeCountdown(date) {
    var current = new Date();
    var seconds = (date.getTime() - current.getTime()) / 1000;
    if (seconds < 0) {
        seconds = 0;
    }
    var days = Math.floor(seconds / (3600 * 24));
    seconds = seconds % (3600 * 24);
    var hours = Math.floor(seconds / 3600);
    if (hours < 10) {
        hours = "0" + hours;
    }
    seconds = seconds % 3600;
    var minutes = Math.floor(seconds / 60);
    if (minutes < 10) {
        minutes = "0" + minutes;
    }
    seconds = seconds % 60;
    var second = Math.floor(seconds);
    if (second < 10) {
        second = "0" + second;
    }
    var result = "<span class=\"digit\">" + days + "</span> days <span class=\"digit\">" + hours + "</span> hours <span class=\"digit\">" + minutes + "</span> minutes <span class=\"digit\">" + second + "</span> seconds";
    $("#clock").html(result);
}