
(function () {
    'use strict';

    function startPlugin() {
        if (window.kino_online_started) return;
        window.kino_online_started = true;

        var button = $(
            '<li class="menu__item selector">' +
            '<div class="menu__text">Kino Online</div>' +
            '</li>'
        );

        button.on('hover:enter', function () {
            Lampa.Player.play({
                title: 'Big Buck Bunny',
                url: 'https://download.blender.org/peach/bigbuckbunny_movies/BigBuckBunny_640x360.m4v'
            });
        });

        $('.menu .menu__list').first().append(button);

        Lampa.Noty.show('Kino Online подключён');
    }

    if (window.appready) {
        startPlugin();
    } else {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
