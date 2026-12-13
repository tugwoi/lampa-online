/* Kino Online: ES5, authorized catalog search, no local server. */
(function (window) {
    'use strict';
    if (window.KinoOnline) return;
    var embedded = {
    "schemaVersion": 1,
    "version": "1.1.0",
    "sources": [
        {
            "id": "morevna",
            "name": "Morevna / официальный YouTube",
            "enabled": true,
            "rightsBasis": "Официальные встроенные видеопубликации авторов; без извлечения потоков YouTube",
            "permissionUrl": "https://morevnaproject.org/pepper-and-carrot/",
            "allowedHosts": [
                "www.youtube.com"
            ]
        },
        {
            "id": "commons",
            "name": "Wikimedia Commons",
            "enabled": true,
            "rightsBasis": "CC BY-SA 4.0",
            "permissionUrl": "https://morevnaproject.org/pepper-and-carrot/episode-6/",
            "allowedHosts": [
                "upload.wikimedia.org"
            ]
        },
        {
            "id": "mosfilm",
            "name": "Мосфильм / официальный YouTube",
            "enabled": true,
            "rightsBasis": "Официальная встроенная публикация правообладателя; без извлечения потоков",
            "permissionUrl": "https://www.mosfilm.ru/cinema/films/ivan-vasilevich-menyaet-professiyu/",
            "allowedHosts": [
                "www.youtube.com"
            ]
        },
        {
            "id": "ruMP4",
            "name": "MP4 • русская версия",
            "enabled": true,
            "allowedHosts": [
                "raw.githubusercontent.com",
                "tugwoi.github.io"
            ],
            "rightsBasis": "CC BY-SA 4.0",
            "permissionUrl": "https://commons.wikimedia.org/wiki/File:Morevna_Project_-_Pepper%26Carrot_(animated_comic)_-_Episode_6_-_The_Potion_Contest_(Russian_variant).webm"
        },
        {
            "id": "rutube",
            "name": "Мосфильм • RUTUBE",
            "enabled": true,
            "permissionUrl": "https://www.mosfilm.ru/cinema/",
            "allowedHosts": [
                "rutube.ru"
            ],
            "rightsBasis": "Официальное встраивание со страницы фильма"
        },
        {
            "id": "peer",
            "name": "PeerTube • HLS",
            "enabled": true,
            "allowedHosts": [
                "peertube.touhoppai.moe"
            ],
            "rightsBasis": "CC BY-SA 4.0",
            "permissionUrl": "https://morevnaproject.org/anime/"
        }
    ],
    "entries": [
        {
            "cardId": "morevna-3",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 3",
            "season": 1,
            "episode": 3,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/344c70ac-667c-4ae1-9f10-39216304dcbd/3ba61742-c556-405a-ae85-f65ba979ae38-360.m3u8",
            "voice": "Русская версия",
            "quality": "360p",
            "permissionUrl": "https://morevnaproject.org/anime/episode-3/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/7syTHf9Tr3RaqufknbSzn8",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "344c70ac-667c-4ae1-9f10-39216304dcbd"
        },
        {
            "cardId": "morevna-3",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 3",
            "season": 1,
            "episode": 3,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/344c70ac-667c-4ae1-9f10-39216304dcbd/4a0d7105-f0bc-43ba-b590-3209f71377ea-720.m3u8",
            "voice": "Русская версия",
            "quality": "720p",
            "permissionUrl": "https://morevnaproject.org/anime/episode-3/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/7syTHf9Tr3RaqufknbSzn8",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "344c70ac-667c-4ae1-9f10-39216304dcbd"
        },
        {
            "cardId": "morevna-3",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 3",
            "season": 1,
            "episode": 3,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/344c70ac-667c-4ae1-9f10-39216304dcbd/3eb60ecd-0751-47f9-b483-85598652ada1-1080.m3u8",
            "voice": "Русская версия",
            "quality": "1080p",
            "permissionUrl": "https://morevnaproject.org/anime/episode-3/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/7syTHf9Tr3RaqufknbSzn8",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "344c70ac-667c-4ae1-9f10-39216304dcbd"
        },
        {
            "cardId": "morevna-3",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 3",
            "season": 1,
            "episode": 3,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/344c70ac-667c-4ae1-9f10-39216304dcbd/87150322-5fd6-41c9-ac4e-9f5eb79c2ea8-master.m3u8",
            "voice": "Русская версия",
            "quality": "Авто",
            "permissionUrl": "https://morevnaproject.org/anime/episode-3/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/7syTHf9Tr3RaqufknbSzn8",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "344c70ac-667c-4ae1-9f10-39216304dcbd"
        },
        {
            "cardId": "morevna-4",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 4",
            "season": 1,
            "episode": 4,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/62db14e1-da3e-4f4f-816f-c57673303d25/29c53a12-e2b7-4356-972f-e0b3477a409c-360.m3u8",
            "voice": "Русская версия",
            "quality": "360p",
            "permissionUrl": "https://morevnaproject.org/anime/episode-4/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/dd1NkTGbaGtf4thmX51HPt",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "62db14e1-da3e-4f4f-816f-c57673303d25"
        },
        {
            "cardId": "morevna-4",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 4",
            "season": 1,
            "episode": 4,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/62db14e1-da3e-4f4f-816f-c57673303d25/4e227d35-d248-4d8b-8787-5d6021703f3b-720.m3u8",
            "voice": "Русская версия",
            "quality": "720p",
            "permissionUrl": "https://morevnaproject.org/anime/episode-4/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/dd1NkTGbaGtf4thmX51HPt",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "62db14e1-da3e-4f4f-816f-c57673303d25"
        },
        {
            "cardId": "morevna-4",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 4",
            "season": 1,
            "episode": 4,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/62db14e1-da3e-4f4f-816f-c57673303d25/70b6311b-f4c1-45d1-8345-7bb0c32a0aca-1080.m3u8",
            "voice": "Русская версия",
            "quality": "1080p",
            "permissionUrl": "https://morevnaproject.org/anime/episode-4/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/dd1NkTGbaGtf4thmX51HPt",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "62db14e1-da3e-4f4f-816f-c57673303d25"
        },
        {
            "cardId": "morevna-4",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "peer",
            "title": "Моревна — выпуск 4",
            "season": 1,
            "episode": 4,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "hls",
            "url": "https://peertube.touhoppai.moe/static/streaming-playlists/hls/62db14e1-da3e-4f4f-816f-c57673303d25/81ec7e6f-000e-4cd4-9403-451550f05d82-master.m3u8",
            "voice": "Русская версия",
            "quality": "Авто",
            "permissionUrl": "https://morevnaproject.org/anime/episode-4/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео • https://peertube.touhoppai.moe/w/dd1NkTGbaGtf4thmX51HPt",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "peerId": "62db14e1-da3e-4f4f-816f-c57673303d25"
        },
        {
            "cardId": "pepper6mp4-540",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "ruMP4",
            "title": "Пеппер и Морковка — Конкурс зельеварения",
            "season": 1,
            "episode": 6,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "mp4",
            "url": "https://raw.githubusercontent.com/tugwoi/lampa-online/main/Kino-Online-1.0/pepper6-ru-540.mp4",
            "voice": "Reanimedia, русская озвучка",
            "quality": "540p H.264 / AAC",
            "permissionUrl": "https://commons.wikimedia.org/wiki/File:Morevna_Project_-_Pepper%26Carrot_(animated_comic)_-_Episode_6_-_The_Potion_Contest_(Russian_variant).webm",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; музыка Grégoire Lourme; Reanimedia",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "alternate": "https://tugwoi.github.io/lampa-online/Kino-Online-1.0/pepper6-ru-540.mp4"
        },
        {
            "cardId": "pepper6mp4-360",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "ruMP4",
            "title": "Пеппер и Морковка — Конкурс зельеварения",
            "season": 1,
            "episode": 6,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "mp4",
            "url": "https://raw.githubusercontent.com/tugwoi/lampa-online/main/Kino-Online-1.0/pepper6-ru.mp4",
            "voice": "Reanimedia, русская озвучка",
            "quality": "360p H.264 / AAC",
            "permissionUrl": "https://commons.wikimedia.org/wiki/File:Morevna_Project_-_Pepper%26Carrot_(animated_comic)_-_Episode_6_-_The_Potion_Contest_(Russian_variant).webm",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; музыка Grégoire Lourme; Reanimedia",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
            "alternate": "https://tugwoi.github.io/lampa-online/Kino-Online-1.0/pepper6-ru.mp4"
        },
        {
            "cardId": "pepper-3",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "morevna",
            "title": "Пеппер и Морковка — выпуск 3",
            "season": 1,
            "episode": 3,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=ynNxFjTMDUY",
            "voice": "Русская версия на сайте авторов",
            "quality": "YouTube",
            "permissionUrl": "https://morevnaproject.org/pepper-and-carrot/episode-3/",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; озвучка Reanimedia",
            "license": "Официальный встроенный плеер",
            "licenseUrl": "https://morevnaproject.org/pepper-and-carrot/"
        },
        {
            "cardId": "pepper-4",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "morevna",
            "title": "Пеппер и Морковка — выпуск 4",
            "season": 1,
            "episode": 4,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=Dnj7nLzhkjo",
            "voice": "Русская версия на сайте авторов",
            "quality": "YouTube",
            "permissionUrl": "https://morevnaproject.org/pepper-and-carrot/episode-4/",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; озвучка Reanimedia",
            "license": "Официальный встроенный плеер",
            "licenseUrl": "https://morevnaproject.org/pepper-and-carrot/"
        },
        {
            "cardId": "pepper-5",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "morevna",
            "title": "Пеппер и Морковка — выпуск 5",
            "season": 1,
            "episode": 5,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=KkJP-ufZYuc",
            "voice": "Русская версия на сайте авторов",
            "quality": "YouTube",
            "permissionUrl": "https://morevnaproject.org/pepper-and-carrot/episode-5/",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; озвучка Reanimedia",
            "license": "Официальный встроенный плеер",
            "licenseUrl": "https://morevnaproject.org/pepper-and-carrot/"
        },
        {
            "cardId": "pepper-6",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "morevna",
            "title": "Пеппер и Морковка — выпуск 6",
            "season": 1,
            "episode": 6,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=iY2cuLJHAAA",
            "voice": "Русская версия на сайте авторов",
            "quality": "YouTube",
            "permissionUrl": "https://morevnaproject.org/pepper-and-carrot/episode-6/",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; озвучка Reanimedia",
            "license": "Официальный встроенный плеер",
            "licenseUrl": "https://morevnaproject.org/pepper-and-carrot/"
        },
        {
            "cardId": "morevna-3",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "morevna",
            "title": "Моревна — выпуск 3",
            "season": 1,
            "episode": 3,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=tEnEItOSalc",
            "voice": "Русская версия на сайте авторов",
            "quality": "YouTube",
            "permissionUrl": "https://morevnaproject.org/anime/episode-3/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео",
            "license": "CC BY-SA 4.0; официальный встроенный плеер",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
            "cardId": "morevna-4",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "morevna",
            "title": "Моревна — выпуск 4",
            "season": 1,
            "episode": 4,
            "year": 2016,
            "reviewedTitles": [
                "Morevna",
                "Моревна"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=Q4vCPUjsI_Y",
            "voice": "Русская версия на сайте авторов",
            "quality": "YouTube",
            "permissionUrl": "https://morevnaproject.org/anime/episode-4/",
            "attribution": "Morevna Project; режиссёр Константин Дмитриев; полные титры в видео",
            "license": "CC BY-SA 4.0; официальный встроенный плеер",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
            "cardId": "pepper-6-direct",
            "cardSource": "kino-curated",
            "mediaType": "tv",
            "sourceId": "commons",
            "title": "Пеппер и Морковка — выпуск 6 (прямое видео)",
            "season": 1,
            "episode": 6,
            "year": 2017,
            "reviewedTitles": [
                "Pepper & Carrot",
                "Пеппер и Морковка"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "webm",
            "url": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Morevna_Project_-_Pepper%26Carrot_%28animated_comic%29_-_Episode_6_-_The_Potion_Contest_%28Russian_variant%29.webm",
            "voice": "Reanimedia, русская озвучка",
            "quality": "1080p VP8 / Vorbis",
            "permissionUrl": "https://commons.wikimedia.org/wiki/File:Morevna_Project_-_Pepper%26Carrot_(animated_comic)_-_Episode_6_-_The_Potion_Contest_(Russian_variant).webm",
            "attribution": "Morevna Project; David Revoy; Николай Мамашев; музыка Grégoire Lourme; Reanimedia",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        {
            "cardId": "ivan-rt",
            "cardSource": "kino-curated",
            "mediaType": "movie",
            "sourceId": "rutube",
            "title": "Иван Васильевич меняет профессию",
            "year": 1973,
            "reviewedTitles": [
                "Иван Васильевич меняет профессию",
                "Ivan Vasilyevich Changes His Profession",
                "Ivan Vasilyevich Changes Occupation",
                "Ivan Vasilievich: Back to the Future"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "rutube",
            "url": "https://rutube.ru/play/embed/de108b940b59e5e9d361077328ca9201/",
            "voice": "Русский оригинал",
            "quality": "Авто",
            "permissionUrl": "https://www.mosfilm.ru/cinema/films/ivan-vasilevich-menyaet-professiyu/",
            "attribution": "Киноконцерн «Мосфильм»; режиссёр Леонид Гайдай, 1973",
            "license": "Официальный встроенный плеер; права у правообладателя",
            "licenseUrl": "https://www.mosfilm.ru/cinema/films/ivan-vasilevich-menyaet-professiyu/",
            "tmdbId": 20803
        },
        {
            "cardId": "ivan-1973",
            "cardSource": "kino-curated",
            "mediaType": "movie",
            "sourceId": "mosfilm",
            "title": "Иван Васильевич меняет профессию",
            "year": 1973,
            "reviewedTitles": [
                "Иван Васильевич меняет профессию",
                "Ivan Vasilyevich Changes His Profession",
                "Ivan Vasilyevich Changes Occupation",
                "Ivan Vasilievich: Back to the Future"
            ],
            "audioLanguages": [
                "ru"
            ],
            "format": "youtube",
            "url": "https://www.youtube.com/watch?v=TQ8onQu5QKY",
            "voice": "Русский оригинал",
            "quality": "YouTube",
            "permissionUrl": "https://www.mosfilm.ru/cinema/films/ivan-vasilevich-menyaet-professiyu/",
            "attribution": "Киноконцерн «Мосфильм»; режиссёр Леонид Гайдай, 1973",
            "license": "Официальный встроенный плеер; права у правообладателя",
            "licenseUrl": "https://www.mosfilm.ru/cinema/films/ivan-vasilevich-menyaet-professiyu/",
            "tmdbId": 20803
        }
    ]
};
    var snapshotFilms = [{"title": "Девчата", "year": 1961, "id": "8CYY8EM5xYE", "path": "/cinema/films/devchata/", "rutube": "7358ddc35dd78d6f136be8e99f8be457"}, {"title": "Джентльмены удачи", "year": 1971, "id": "8tJPKSz6Gaw", "path": "/cinema/films/dzhentlmeny-udachi/", "rutube": "8f50ed5a7841ff1418671a3c6b7440d4"}, {"title": "Любовь и голуби", "year": 1984, "id": "qYPVTBIgF7Q", "path": "/cinema/films/lyubov-i-golubi/", "rutube": "68781d890618ea50933ec020fd5060bf"}, {"title": "Операция \"Ы\" и другие приключения Шурика", "year": 1965, "id": "7ICl3sPny94", "path": "/cinema/films/operatsiya-y-i-drugie-priklyucheniya-shurika/", "rutube": "fcb693c38528938caa3b70101b7c58bf"}, {"title": "Сталкер", "year": 1979, "id": "UPerb922QGM", "path": "/cinema/films/stalker/"}, {"title": "Вечный зов", "year": 1973, "id": "0Th7a3HW_XI", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 1}, {"title": "Вечный зов", "year": 1973, "id": "5EbHSD4JuqE", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 2}, {"title": "Вечный зов", "year": 1973, "id": "r-juqxOuLW4", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 3}, {"title": "Вечный зов", "year": 1973, "id": "AYCHVL7Mklk", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 4}, {"title": "Вечный зов", "year": 1973, "id": "-R5pXL29rcs", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 5}, {"title": "Вечный зов", "year": 1973, "id": "WnMqUFtRh3s", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 6}, {"title": "Вечный зов", "year": 1973, "id": "Rxf1LqX0nYY", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 7}, {"title": "Вечный зов", "year": 1973, "id": "MODJpMYJX0Y", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 8}, {"title": "Вечный зов", "year": 1973, "id": "FfNXHvotlnE", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 9}, {"title": "Вечный зов", "year": 1973, "id": "rb2IRncjQlQ", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 10}, {"title": "Вечный зов", "year": 1973, "id": "4djIJqGQYM4", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 11}, {"title": "Вечный зов", "year": 1973, "id": "NTBi77oQ8vw", "path": "/cinema/films/vechnyy-zov/", "season": 1, "episode": 12}];
    var indexURL = 'https://cdn.jsdelivr.net/gh/tugwoi/lampa-online@main/Kino-Online-1.0/films.json';
    var cachedFilms, cacheTime = 0;
    function withIndex(rows) {
        var entries = embedded.entries.slice(), seen = {};
        if (!Array.isArray(rows) || !rows.length || rows.length > 3000) throw new Error('INDEX');
        rows.forEach(function (r) {
            if (!r || typeof r.title !== 'string' || !r.title || !/^[a-zA-Z0-9_-]{11}$/.test(r.id) ||
                !/^\/cinema\/films\/[a-z0-9_-]+\/$/.test(r.path) || !/^[12][0-9]{3}$/.test(r.year) || seen[r.id]) return;
            var tv = r.episode != null || r.season != null;
            if (tv && (!(r.episode > 0) || !(r.season > 0))) return;
            if (r.id === 'TQ8onQu5QKY' || r.title.length > 200 || /[<>]/.test(r.title)) return;
            seen[r.id] = true;
            var page = 'https://www.mosfilm.ru' + r.path;
            entries.push({sourceId:'mosfilm',cardSource:'kino-curated',cardId:'mf-'+r.id,mediaType:tv?'tv':'movie',
                title:r.title,reviewedTitles:[r.title],year:r.year,season:r.season,episode:r.episode,
                audioLanguages:['ru'],voice:'Русский оригинал',quality:'Авто',format:'youtube',
                url:'https://www.youtube.com/watch?v='+r.id,permissionUrl:page,attribution:'Мосфильм • '+r.year,
                license:'Официальный плеер YouTube',licenseUrl:page});
            if (typeof r.rutube === 'string' && /^[a-f0-9]{32}$/.test(r.rutube)) {
                var rt = JSON.parse(JSON.stringify(entries[entries.length-1]));
                rt.sourceId = rt.format = 'rutube';
                rt.cardId = 'rt-'+r.rutube;
                rt.license = 'Официальный плеер RUTUBE';
                rt.url = 'https://rutube.ru/play/embed/'+r.rutube+'/';
                entries.splice(entries.length-1,0,rt);
            }
        });
        if (entries.length === embedded.entries.length) throw new Error('EMPTY_INDEX');
        return {schemaVersion:1,sources:embedded.sources,entries:entries};
    }
    function loadIndex(ticket, done) {
        if (cachedFilms && new Date().getTime()-cacheTime < 1800000) { done(cachedFilms); return; }
        getJSON(indexURL,ticket,function (error, rows) {
            var data;
            if (!error) try { data = withIndex(rows); } catch (e) { error = 'INDEX'; }
            if (error) { record('Индекс • '+error+' • встроенная копия'); data = cachedFilms || withIndex(snapshotFilms); }
            else { cachedFilms = data; cacheTime = new Date().getTime(); }
            done(data);
        },4000);
    }
    var state = {version: '1.1.0', started: false, code: 'LOADED', count: 0};
    var generation = 0;
    var requests = [];
    var closingForPlayback = false;
    var L, $;
    function report(code, message) {
        state.code = code;
        state.message = message;
        if (window.console && window.console.log) window.console.log('[KinoOnline] ' + code + ': ' + message);
    }
    function notice(message) { if (L && L.Noty) L.Noty.show(message); }
    function escape(text) {
        return String(text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }
    function https(url) { return typeof url === 'string' && /^https:\/\/[a-z0-9.-]+(?::443)?(?:\/[^\s]*)?$/i.test(url); }
    function host(url) { var m = String(url).match(/^https:\/\/([^/:?#]+)/i); return m ? m[1].toLowerCase() : ''; }
    function russian(languages) {
        if (!Array.isArray(languages)) return false;
        for (var n = 0; n < languages.length; n++) {
            if (/^(ru|rus|ru[-_]ru)$/i.test(String(languages[n]))) return true;
        }
        return false;
    }
    function candidates(catalog, card, context) {
        var result = [], sources = catalog.sources, entries = catalog.entries;
        if (catalog.schemaVersion !== 1 || !Array.isArray(sources) || !Array.isArray(entries)) throw new Error('CATALOG_SCHEMA');
        if (card.id == null && !card.title && !card.name && !card.original_title && !card.original_name) return result;
        var type = card.media_type || (card.first_air_date || card.name ? 'tv' : 'movie');
        var namespace = card.source || 'tmdb';
        for (var n = 0; n < entries.length; n++) {
            var item = entries[n], source = null;
            if (!item || item.mediaType !== type) continue;
            var identity = item.cardId != null && String(item.cardId) === String(card.id) && item.cardSource === namespace;
            if (namespace === 'tmdb' && item.tmdbId && String(item.tmdbId) === String(card.id)) identity = true;
            if (!identity && Array.isArray(item.reviewedTitles) && item.year && String(card.release_date || card.first_air_date || '').slice(0, 4) === String(item.year)) {
                for (var t = 0; t < item.reviewedTitles.length; t++) {
                    var alias = normalize(item.reviewedTitles[t]);
                    if (alias && (alias === normalize(card.title || card.name) || alias === normalize(card.original_title || card.original_name))) identity = true;
                }
            }
            if (!identity && item.sourceId === 'peer' && type === 'tv' && !card.first_air_date && /^(morevna|моревна)$/.test(normalize(card.name || card.title))) identity = true;
            if (!identity) continue;
            if (item.cardSource !== 'kino-curated' && item.fullLength !== true) continue;
            if (item.trailer || item.preview || item.clip) continue;
            if (type === 'tv' && context.episode && +item.episode !== +context.episode) continue;
            if (!russian(item.audioLanguages) || !https(item.url)) continue;
            if (item.audioLanguages.length !== 1) continue;
            if (item.format !== 'mp4' && item.format !== 'hls' && item.format !== 'webm' && item.format !== 'youtube' && item.format !== 'rutube') continue;
            if (item.format === 'rutube' && !/^https:\/\/rutube\.ru\/play\/embed\/[a-f0-9]{32}\/$/.test(item.url)) continue;
            if (item.format === 'youtube' && !/^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]{11}$/.test(item.url)) continue;
            if (type === 'tv' && (!(item.season > 0) || !(item.episode > 0))) continue;
            if (type === 'tv' && context.season && Number(item.season) !== Number(context.season)) continue;
            for (var s = 0; s < sources.length; s++) if (sources[s] && sources[s].id === item.sourceId) { source = sources[s]; break; }
            if (!source || source.enabled !== true || !https(source.permissionUrl) || !source.rightsBasis || !Array.isArray(source.allowedHosts)) continue;
            var allowed = false;
            for (var h = 0; h < source.allowedHosts.length; h++) if (host(item.url) === String(source.allowedHosts[h]).toLowerCase()) allowed = true;
            if (!allowed) continue;
            result.push({title: escape((item.title || card.title || card.name) + (type === 'tv' ? ' S' + item.season + ' E' + item.episode : '')),
                subtitle: escape((source.name || source.id) + ' • RU • ' + (item.quality || '') + ' ' + (item.voice || '') + ' • ' + item.format), stream: item});
        }
        return result;
    }
    function normalize(value) { return String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/[\s.,:;!?«»"'()\-–—&]+/g, ' ').replace(/^\s+|\s+$/g, ''); }
    var closeEmbed, ytScript;
    function embedPlayer(item) {
        if (closeEmbed) closeEmbed();
        var rt = item.format === 'rutube', origin = 'https://rutube.ru';
        var box = document.createElement('div'), frame, player, slot, poll, timer;
        var old = document.activeElement, ready = false, playing = false, closed = false, wanted = true;
        var name = rt ? 'RUTUBE' : 'YouTube';
        box.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:#000;z-index:2147483646;outline:none';
        box.tabIndex = -1;
        document.body.appendChild(box);
        box.focus();
        function log(s) { record(name + ' • ' + s); }
        function close() {
            if (closed) return;
            closed = true;
            closeEmbed = null;
            window.clearInterval(poll);
            window.clearTimeout(timer);
            window.removeEventListener('message', message, false);
            window.removeEventListener('keydown', key, true);
            window.removeEventListener('pagehide', close, false);
            try { if (player) player.destroy(); } catch (ignore) {}
            if (box.parentNode) box.parentNode.removeChild(box);
            if (old && old.focus) old.focus();
        }
        function fail(reason) {
            if (closed) return;
            log(reason);
            close();
            notice(name + ' • ' + reason);
        }
        function watch() {
            window.clearTimeout(timer);
            timer = window.setTimeout(function () {
                if (closed || playing) return;
                if (!ready) fail('Нет ответа API за 25 с');
                else log('Старт не подтверждён. Нажмите Play');
            }, 25000);
        }
        function command(action, seconds) {
            if (closed) return;
            if (action !== 'relativelySeek') wanted = action === 'play';
            if (!ready) return;
            try {
                if (rt) frame.contentWindow.postMessage(JSON.stringify({type:'player:'+action,
                    data:seconds ? {time:seconds} : {}}), origin);
                else if (seconds) player.seekTo(Math.max(0, player.getCurrentTime()+seconds), true);
                else if (wanted) player.playVideo();
                else player.pauseVideo();
                if (action === 'play') watch();
            } catch (e) { log('Команда недоступна '+action); }
        }
        function key(e) {
            var k = e.keyCode || e.which;
            if ([13,415,19,179,10252,37,39,412,417,8,27,10009,413,38,40].indexOf(k)<0) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            if (e.repeat) return;
            if ([8,27,10009,413].indexOf(k)>=0) close();
            else if (k===37 || k===39 || k===412 || k===417) command('relativelySeek', k===37 || k===412 ? -10 : 10);
            else if (k===415 || k===19) command(k===415 ? 'play' : 'pause');
            else if (k===40 && frame) frame.focus();
            else if (k!==38 && k!==40) command(playing ? 'pause' : 'play');
        }
        function start() {
            if (ready || closed) return;
            ready = true;
            log('API готов');
            box.focus();
            if (wanted) command('play');
            else window.clearTimeout(timer);
        }
        function stateChange(value) {
            if (closed) return;
            log(String(value).slice(0,40));
            if (value === 'playing' || value === 1) {
                playing = true;
                window.clearTimeout(timer);
            } else if (value === 'paused' || value === 'stopped' || value === 2 || value === 0) playing = false;
        }
        function message(e) {
            if (!rt || !frame || e.source !== frame.contentWindow || e.origin !== origin) return;
            var m = e.data;
            try { if (typeof m === 'string') m = JSON.parse(m); } catch (ignore) { return; }
            if (!m) return;
            if (m.type === 'player:ready') start();
            if (m.type === 'player:changeState' && m.data) stateChange(m.data.state);
            if (m.type === 'player:error') fail('Ошибка сервиса');
        }
        function initYT() {
            if (closed || !window.YT || typeof window.YT.Player !== 'function') return;
            window.clearInterval(poll);
            var vars = {playsinline:1, controls:1, hl:'ru', autoplay:0};
            if (/^https?:$/.test(window.location.protocol)) vars.origin = window.location.protocol+'//'+window.location.host;
            try {
                player = new window.YT.Player(slot, {width:'100%',height:'100%',videoId:item.url.split('v=')[1],
                    playerVars:vars, events:{
                        onReady:function (e) { if (!closed) { player = e.target; frame = player.getIframe(); start(); } },
                        onStateChange:function (e) { stateChange(e.data); },
                        onAutoplayBlocked:function () { if (!closed) { playing=false; log('Автозапуск заблокирован. Нажмите ОК'); } },
                        onError:function (e) {
                            var c = Number(e.data);
                            fail('Ошибка '+c+(c===153 ? ' • нет идентификации клиента' : c===101 || c===150 ? ' • встраивание запрещено' : ''));
                        }
                    }});
            } catch (err) { fail('Не удалось создать плеер'); }
        }
        closeEmbed = close;
        window.addEventListener('keydown',key,true);
        window.addEventListener('pagehide',close,false);
        watch();
        if (rt) {
            window.addEventListener('message',message,false);
            frame = document.createElement('iframe');
            frame.style.cssText = 'display:block;border:0;width:100%;height:100%';
            frame.setAttribute('allow','autoplay; fullscreen; encrypted-media; picture-in-picture');
            frame.setAttribute('allowfullscreen','');
            frame.tabIndex = -1;
            frame.src = item.url;
            box.appendChild(frame);
        } else {
            slot = document.createElement('div');
            box.appendChild(slot);
            poll = window.setInterval(initYT,150);
            if (!(window.YT && window.YT.Player) && !ytScript) {
                ytScript = document.createElement('script');
                ytScript.src = 'https://www.youtube.com/iframe_api';
                ytScript.onerror = function () {
                    ytScript = null;
                    fail('Не загрузился IFrame API');
                };
                document.body.appendChild(ytScript);
            }
            initYT();
        }
    }

    function play(item, ticket, html5) {
        if (ticket !== generation) return;
        var failed = false, tried = false;
        var backup = item.sourceId === 'ruMP4' && /^https:\/\/tugwoi\.github\.io\/lampa-online\/Kino-Online-1\.0\/pepper6-ru(-540)?\.mp4$/.test(item.alternate) ? item.alternate : '';
        closingForPlayback = true;
        if (L.Select.closeAll) L.Select.closeAll();
        else if (L.Select.close) L.Select.close();
        closingForPlayback = false;
        L.Controller.toggle('content');
        if (item.format === 'rutube' || item.format === 'youtube') { embedPlayer(item); return; }
        if (html5 && (item.format === 'mp4' || item.format === 'webm')) { direct(item.url); return; }
        report('PLAY_REQUESTED', 'Видео передано плееру; воспроизведение ещё не подтверждено');
        L.Player.play({kino11: true, title: item.title || 'Kino Online', url: item.url, error: function (work, retry) {
            if (!tried && backup && ticket === generation && typeof retry === 'function' && L.Player.playdata && L.Player.playdata() === work) {
                tried = true;
                notice('MP4 • пробую ту же версию с GitHub Pages');
                retry(backup); return;
            }
            if (failed || ticket !== generation) return;
            failed = true;
            report('PLAYBACK_ERROR', 'Плеер не смог открыть видео. Проверьте доступность источника и поддержку формата телевизором.');
            notice(state.message);
        }});
    }
    function select(items, ticket, back) {
        var fields = [['Название','title'], ['Сезон','season'], ['Серия','episode'], ['Источник','sourceId'], ['Озвучка','voice'], ['Качество','quality']];
        var labels = {peer:'PeerTube • HLS • Lampa',rutube:'Мосфильм • RUTUBE',ruMP4:'MP4 • без YouTube',commons:'Wikimedia Commons',morevna:'Morevna • YouTube',mosfilm:'Мосфильм • YouTube'};
        function level(rows, depth, previous) {
            if (ticket !== generation) return;
            if (depth === fields.length) { choose(rows,ticket,previous); return; }
            var field = fields[depth], options = [], groups = {};
            rows.forEach(function (row) {
                var v = row.stream[field[1]];
                if (depth === 0 && row.stream.mediaType === 'tv') v = (row.stream.reviewedTitles || [row.stream.title])[0];
                if (depth === 5 && row.stream.sourceId === 'peer') v += ' • CC BY-SA • Morevna Project';
                if (field[1] === 'sourceId') v = labels[v] || v;
                var key = ':' + String(v || 'Авто');
                if (!groups[key]) {
                    groups[key] = [];
                    options.push({title:escape((depth === 1 || depth === 2 ? field[0]+' ' : '') + (v || 'Авто')),key:key,num:Number(v)});
                }
                groups[key].push(row);
            });
            if (options.length < 2) { level(rows,depth+1,previous); return; }
            if (depth === 1 || depth === 2) options.sort(function (a,b) { return a.num-b.num; });
            L.Select.show({title:field[0],items:options,onBack:function () {
                if (ticket !== generation || closingForPlayback) return;
                if (previous) previous(); else L.Controller.toggle('content');
            },onSelect:function (o) { level(groups[o.key],depth+1,function () { level(rows,depth,previous); }); }});
        }
        level(items,0,back);
    }
    function choose(items, ticket, back) {
        var original = items[0].stream;
        if (items.length === 1 && original.sourceId === 'peer') {
            notice(escape(original.attribution + ' • ' + original.license + ' • ' + original.licenseUrl));
            play(original,ticket); return;
        }
        if (items.length === 1 && (original.format === 'rutube' || original.format === 'youtube')) {
            play(original,ticket); return;
        }
        if (items.length !== 1 || original.sourceId !== 'commons' || original.qualityResolved) {
            chooseReady(items,ticket,back); return;
        }
        var filename = decodeURIComponent(original.url.split('/').pop());
        var apiURL = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=videoinfo&viprop=url%7Cderivatives&titles=' + encodeURIComponent('File:' + filename);
        getJSON(apiURL,ticket,function (failure,data) {
            var variants = items.slice();
            try {
                var page = data.query.pages['60882268'], info = page.videoinfo[0];
                if (info.url.split('?')[0] !== original.url) throw new Error('identity');
                var player = document.createElement('video');
                info.derivatives.forEach(function (d) {
                    if (!d.type || d.type.indexOf('video/webm') !== 0 || !player.canPlayType || !/^(maybe|probably)$/.test(player.canPlayType(d.type))) return;
                    if (!https(d.src) || host(d.src) !== 'upload.wikimedia.org' || decodeURIComponent(d.src).indexOf('/'+filename+'/'+filename+'.') < 0 || !(d.height > 0)) return;
                    var copy = {}, key;
                    for (key in original) if (Object.prototype.hasOwnProperty.call(original,key)) copy[key] = original[key];
                    copy.url = d.src;
                    copy.quality = d.height + 'p • ' + d.type;
                    copy.qualityResolved = true;
                    variants.push({title:items[0].title,subtitle:escape('Wikimedia Commons • RU • '+copy.quality),stream:copy});
                });
            } catch (err) { record('Wikimedia • '+(failure || 'нет дополнительных форматов')); }
            chooseReady(variants,ticket,back);
        },4000);
    }
    function chooseReady(items, ticket, back) {
        L.Select.show({title: items.length > 1 ? 'Качество • русское аудио' : 'Kino Online • русское аудио', items: items,
            onBack: function () { if (!closingForPlayback) { if (back) back(); else L.Controller.toggle('content'); } },
            onSelect: function (selected) {
                if (ticket !== generation) return;
                var item = selected.stream;
                if (!item.attribution) { play(item, ticket); return; }
                var credit = escape(item.attribution + ' • ' + item.license + ' • ' + item.licenseUrl + ' • ' + item.permissionUrl + (item.sourceId === 'ruMP4' ? ' • Перекодировано в H.264/AAC, уменьшено разрешение • CC BY-SA 4.0' : ' • Видео без изменений'));
                var modes = [{title: (item.format === 'youtube' ? 'YouTube • ' : 'Смотреть в Lampa • ') + escape(item.title), subtitle: credit}];
                if (item.format === 'mp4' || item.format === 'webm') modes.push({title: 'Резерв HTML5 • ' + escape(item.title), subtitle: credit, directMode: true});
                if (item.sourceId === 'ruMP4') modes.push({title:'Lampa • второй адрес MP4 (Pages)',subtitle:credit,mirror:true});
                L.Select.show({title: 'Источник и авторы', items: modes,
                    onBack: function () { if (!closingForPlayback && ticket === generation) chooseReady(items, ticket, back); },
                    onSelect: function (mode) { var choice = item;
                        if (mode && mode.mirror && item.sourceId === 'ruMP4' && host(item.alternate) === 'tugwoi.github.io' && https(item.alternate)) {
                            choice = JSON.parse(JSON.stringify(item)); choice.url = item.alternate; choice.alternate = '';
                        }
                        play(choice, ticket, mode && mode.directMode); }});
            }});
    }
    function browse() {
        cancel();
        var ticket = generation;
        loadIndex(ticket, function (catalog) {
            var items = [], n;
            try {
                if (!catalog || !Array.isArray(catalog.entries)) throw new Error('SCHEMA');
                for (n = 0; n < catalog.entries.length; n++) {
                    var entry = catalog.entries[n];
                    if (entry.cardSource !== 'kino-curated') continue;
                    items = items.concat(candidates({schemaVersion: catalog.schemaVersion, sources: catalog.sources, entries: [entry]},
                        {id: entry.cardId, source: 'kino-curated', media_type: entry.mediaType}, {}));
                }
            } catch (e) { report('CATALOG_SCHEMA', 'Неподдерживаемый формат каталога'); notice(state.message); return; }
            if (!items.length) { notice('В открытом RU-каталоге пока нет записей'); return; }
            select(items, ticket, function () { L.Controller.toggle('menu'); });
        });
    }
    function cancel() {
        generation++;
        while (requests.length) requests.pop()();
    }
    function getJSON(url, ticket, callback, timeout) {
        var xhr = new XMLHttpRequest(), done = false;
        function finish(code, data) {
            if (done) return;
            done = true;
            window.clearTimeout(timer);
            if (ticket !== generation) return;
            callback(code, data);
        }
        var timer = window.setTimeout(function () { finish('TIMEOUT'); xhr.abort(); }, timeout || 15000);
        requests.push(function () { done = true; window.clearTimeout(timer); xhr.abort(); });
        xhr.onreadystatechange = function () {
            if (xhr.readyState !== 4) return;
            if (xhr.status < 200 || xhr.status >= 300) { finish('HTTP_' + xhr.status); return; }
            var data;
            try { data = JSON.parse(xhr.responseText); }
            catch (error) { finish('INVALID_JSON'); return; }
            finish(null, data);
        };
        xhr.onerror = function () { finish('NETWORK'); };
        try { xhr.open('GET', url, true); xhr.send(); }
        catch (error) { finish('REQUEST_FAILED'); }
    }
    function query(card, context) {
        var values = {id: card.id, source: card.source || 'tmdb', type: card.media_type || (card.first_air_date || card.name ? 'tv' : 'movie'),
            title: card.title || card.name || '', original_title: card.original_title || card.original_name || '',
            year: String(card.release_date || card.first_air_date || '').slice(0, 4), language: 'ru', season: context.season || ''};
        var parts = [], key;
        for (key in values) if (Object.prototype.hasOwnProperty.call(values, key)) parts.push(encodeURIComponent(key) + '=' + encodeURIComponent(values[key] == null ? '' : values[key]));
        return parts.join('&');
    }
    // Wikidata resolves titles only. Never accept streams or audio claims from metadata.
    function metadataURL(card) {
        var type = card.media_type || (card.first_air_date || card.name ? 'tv' : 'movie');
        var year = String(card.release_date || card.first_air_date || '').slice(0, 4);
        var title = String(card.title || card.name || card.original_title || card.original_name || '').slice(0, 180);
        if ((card.source || 'tmdb') !== 'tmdb' || !/^[0-9]+$/.test(String(card.id)) ||
            !/^[0-9]{4}$/.test(year) || !title || (type !== 'movie' && type !== 'tv')) return '';
        var prop = type === 'movie' ? 'P4947' : 'P4983';
        var q = 'SELECT DISTINCT ?name WHERE { ?work wdt:' + prop + ' "' + card.id +
            '" ; wdt:P577 ?date ; rdfs:label ?name . FILTER(YEAR(?date) = ' + year +
            ') FILTER(LANG(?name) IN ("ru","en")) FILTER EXISTS { ?work (rdfs:label|skos:altLabel|wdt:P1476) ?known . ' +
            'FILTER(LCASE(STR(?known)) = LCASE(' + JSON.stringify(title) + ')) } } LIMIT 8';
        return 'https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q);
    }
    // Search both indexes, then confirm metadata at the reviewed publisher.
    function peerSearch(card,ctx,ticket,done) {
        var base = 'https://peertube.touhoppai.moe', seen = {}, extra = [], pending = 2, ended = false;
        var title = String(card.name || card.title || card.original_name || card.original_title || '').slice(0,120);
        var name = normalize(title), type = card.media_type || (card.name || card.first_air_date ? 'tv' : 'movie');
        var more = /^(моревна|morevna)$/.test(name), pepper = /^(pepper carrot|пеппер и морковка)$/.test(name);
        var year = String(card.first_air_date || card.release_date || '').slice(0,4);
        if (!title) { done([]); return; }
        var q = '?languageOneOf=ru&licenceOneOf=2&nsfw=false&count=30&search=' +
            encodeURIComponent(more ? 'Morevna' : pepper ? 'Pepper' : title);
        function finish() {
            if (ended || ticket !== generation) return;
            ended = true;
            window.clearTimeout(deadline);
            done(extra);
        }
        var deadline = window.setTimeout(finish,3200);
        function next() { if (--pending === 0) finish(); }
        function valid(v) {
            return v && v.language && v.language.id === 'ru' && v.licence && +v.licence.id === 2 &&
                v.channel && v.channel.name === '9e950da8-5f2f-481c-b81c-185734bf62eb' &&
                !v.nsfw && !v.isLive && v.duration >= 300 && /^[a-f0-9-]{36}$/.test(v.uuid);
        }
        function inspect(v) {
            if (!valid(v) || seen[v.uuid] || type !== 'tv') return;
            seen[v.uuid] = true;
            var m = /^Morevna Episode ([34])\.\d+\.\d+ \(Russian\)$/.exec(v.name);
            var ep = more && m && (!year || year === '2016') ? +m[1] :
                pepper && (!year || year === '2017') && v.uuid === '39f86dd1-283c-4a87-8eb1-4c20e66bf4d6' ? 6 : 0;
            if (!ep || (ctx.episode && +ctx.episode !== ep) || (ctx.season && +ctx.season !== 1)) return;
            var template, pinned = [];
            embedded.entries.forEach(function (r) {
                if (r.peerId === v.uuid) pinned.push(r);
                if (r.episode === ep && r.sourceId === (more ? 'peer' : 'ruMP4')) template = r;
            });
            if (!template) return;
            pending++;
            getJSON(base+'/api/v1/videos/'+v.uuid,ticket,function (err,d) {
                if (ended) return;
                if (!err && valid(d) && d.uuid === v.uuid && d.name === v.name && Array.isArray(d.streamingPlaylists)) {
                    var h = d.streamingPlaylists[0], url = h && h.playlistUrl;
                    var prefix = base+'/static/streaming-playlists/hls/'+v.uuid+'/';
                    if (typeof url === 'string' && url.indexOf(prefix) === 0 && /^[a-z0-9-]+\.m3u8$/.test(url.slice(prefix.length))) {
                        if (pinned.length) {
                            pinned.forEach(function (r) { if (r.quality === 'Авто') r.url = url; });
                        } else {
                            var r = JSON.parse(JSON.stringify(template));
                            r.url = url; r.sourceId = 'peer'; r.quality = 'Авто'; r.format = 'hls';
                            r.voice = more ? 'Русская версия • '+d.name.split(' ')[2] : 'Русская версия';
                            r.attribution = 'Morevna Project • '+base+'/w/'+v.uuid;
                            r.license = 'CC BY-SA 4.0'; r.licenseUrl = 'https://creativecommons.org/licenses/by-sa/4.0/';
                            extra.push({title:escape(r.title),subtitle:escape(r.voice),stream:r});
                        }
                    }
                }
                next();
            },1800);
        }
        function found(error,data) {
            if (ended) return;
            if (!error && data && Array.isArray(data.data)) data.data.forEach(inspect);
            next();
        }
        getJSON(base+'/api/v1/search/videos'+q,ticket,found,2100);
        getJSON('https://sepiasearch.org/api/v1/search/videos'+q,ticket,found,2100);
    }

    function search(card, context) {
        context = {season: context.season && (context.season.season_number || context.season), episode: context.episode && (context.episode.episode_number || context.episode)};
        cancel();
        var ticket = generation;
        state.count = 0;
        state.errors = [];
        var local = candidates(embedded, card, context);
        if (local.length && local[0].stream.tmdbId === 20803) {
            state.count = local.length;
            select(local,ticket);
            return;
        }
        notice('Поиск видео с русской озвучкой…');
        peerSearch(card,context,ticket,function (extra) {
            if (ticket !== generation) return;
            if (local.some(function(x){ return x.stream.sourceId === 'peer'; })) {
                var result = local.concat(extra);
                state.count = result.length;
                select(result,ticket);
            } else indexedSearch(card,context,ticket,extra);
        });
    }
    function indexedSearch(card,context,ticket,extra) {
        loadIndex(ticket, function (catalog) {
            var items;
            try { items = extra.concat(candidates(catalog, card, context)); }
            catch (e) { report('CATALOG_SCHEMA', 'Неподдерживаемый формат каталога'); notice(state.message); return; }
            var providers = [], n;
            for (n = 0; n < catalog.sources.length; n++) {
                var source = catalog.sources[n];
                if (source && source.enabled === true && source.rightsBasis && https(source.permissionUrl) && https(source.searchUrl) && Array.isArray(source.allowedHosts)) providers.push(source);
            }
            var lookup = items.length || providers.length ? '' : metadataURL(card);
            var remaining = providers.length + (lookup ? 1 : 0);
            function show() {
                state.count = items.length;
                if (!items.length) {
                    report(state.errors.length ? 'SOURCES_FAILED' : 'EMPTY_RU', state.errors.length ? 'Ошибка поиска. Доступность видео не установлена' : 'Для этой карточки нет разрешённых источников с подтверждённым русским аудио');
                    notice(state.message); return;
                }
                report(state.errors.length ? 'PARTIAL' : 'RESULTS', 'Найдено вариантов: ' + items.length);
                if (state.errors.length) notice('Часть источников недоступна. Показаны доступные варианты.');
                select(items, ticket);
            }
            if (!remaining) { show(); return; }
            if (lookup) getJSON(lookup, ticket, function (failure, data) {
                var rows = data && data.results && data.results.bindings, a, b, matches, label;
                if (failure || !Array.isArray(rows)) state.errors.push({source: 'Wikidata', code: failure || 'METADATA_SCHEMA'});
                else for (a = 0; a < rows.length; a++) {
                    label = rows[a] && rows[a].name;
                    if (!label || typeof label.value !== 'string' || !label.value) continue;
                    matches = candidates(catalog, {id: card.id, source: card.source, media_type: card.media_type ||
                        (card.first_air_date || card.name ? 'tv' : 'movie'), title: label.value,
                        release_date: card.release_date, first_air_date: card.first_air_date}, context);
                    for (b = 0; b < matches.length; b++) {
                        if (!items.some(function (x) { return x.stream.url === matches[b].stream.url; })) items.push(matches[b]);
                    }
                }
                remaining--;
                if (!remaining) show();
            });
            function fetchProvider(provider) {
                getJSON(provider.searchUrl + (provider.searchUrl.indexOf('?') >= 0 ? '&' : '?') + query(card, context), ticket, function (failure, data) {
                    if (!failure) {
                        try {
                            var entries = [], j;
                            if (!data || !Array.isArray(data.entries)) throw new Error('SCHEMA');
                            for (j = 0; j < data.entries.length; j++) {
                                var remote = data.entries[j];
                                if (remote && remote.sourceId === provider.id && remote.cardSource === (card.source || 'tmdb') &&
                                    String(remote.cardId) === String(card.id)) entries.push(remote);
                            }
                            items = items.concat(candidates({schemaVersion: 1, sources: [provider], entries: entries}, card, context));
                        } catch (e) { failure = 'SOURCE_SCHEMA'; }
                    }
                    if (failure) state.errors.push({source: provider.id, code: failure});
                    remaining--;
                    if (!remaining) show();
                });
            }
            for (n = 0; n < providers.length; n++) fetchProvider(providers[n]);
        });
    }
    function onFull(event) {
        if (event.type === 'start') { if (closeEmbed) closeEmbed(); cancel(); return; }
        if (event.type !== 'complite' || !event.data || !event.data.movie || !event.body) return;
        cancel();
        var body = $(event.body), card = {}, key;
        for (key in event.data.movie) if (Object.prototype.hasOwnProperty.call(event.data.movie, key)) card[key] = event.data.movie[key];
        if (!card.source && event.object && event.object.source) card.source = event.object.source;
        if (body.find('.kino-online-button').length) return;
        var container = body.find('.buttons--container').first();
        if (!container.length) container = body.find('.full-start-new__buttons, .full-start__buttons').first();
        if (!container.length) { report('CARD_CONTAINER_MISSING', 'Контейнер кнопок этой версии Lampa не найден'); return; }
        var button = $('<div class="full-start__button selector kino-online-button"><span>Смотреть онлайн</span></div>');
        button.on('hover:enter', function (e, context) { search(card, context || {}); });
        container.append(button);
        report('CARD_READY', 'Кнопка добавлена для текущей карточки');
    }

    var active = null, watchdog, lastTime, progress;
    var tests = [
        {title: 'MP4 • jsDelivr • Lampa', url: 'https://cdn.jsdelivr.net/gh/mdn/shared-assets@37a0345c926d16c18525f739d20f1361b48c2f39/videos/flower.mp4'},
        {title: 'WebM / VP8', url: 'https://developer.mozilla.org/shared-assets/videos/flower.webm'},
        {title: 'YouTube / русский', url: 'https://www.youtube.com/watch?v=iY2cuLJHAAA'}
    ];
    var logRows = [], reportRow, detach = function () {}, probing = false;
    function record(line) {
        logRows.push(String(line).slice(0, 190));
        if (logRows.length > 45) logRows.shift();
        if (reportRow) reportRow.find('.settings-param__descr').text(line);
    }
    function probe(name, url, next) {
        var x = new XMLHttpRequest(), ended = false, start = new Date().getTime();
        var timer = window.setTimeout(function () { finish('таймаут 10 с'); }, 10000);
        function finish(msg) {
            if (ended) return;
            ended = true;
            window.clearTimeout(timer);
            x.onreadystatechange = x.onerror = x.onprogress = null;
            try { x.abort(); } catch (ignore) {}
            record(name + ' • ' + msg + ' • ' + (new Date().getTime() - start) + ' мс');
            next();
        }
        function read(bytes) {
            try {
                var code = x.status;
                if (!code) { finish('HTTP 0: DNS/TLS/CORS или сеть'); return; }
                finish('HTTP ' + code + ' ' + (x.getResponseHeader('Content-Type') || '?') +
                    ' • получено ' + bytes + ' Б' + (code === 206 ? ' • Range OK' : ''));
            } catch (e) { finish(e.name); }
        }
        try {
            x.open('GET', url, true);
            // Plain GET without custom headers. Stop after the first progress event.
            try { x.responseType = 'arraybuffer'; } catch (ignore) {}
            x.onprogress = function (e) { if (e.loaded) read(e.loaded); };
            x.onerror = function () { finish('сеть/TLS/CORS'); };
            x.onreadystatechange = function () {
                if (x.readyState === 4) read(x.response && (x.response.byteLength || x.response.length) || 0);
            };
            x.send();
        } catch (e) { finish(e.name); }
    }
    function network() {
        if (probing) return;
        probing = true;
        notice('Проверка обычного GET. Результаты в журнале');
        var queue = [['MP4 jsDelivr', tests[0].url], ['MP4 MDN', 'https://developer.mozilla.org/shared-assets/videos/flower.mp4']];
        function advance() {
            var pair = queue.shift();
            if (pair) probe(pair[0], pair[1], advance);
            else { probing = false; notice('Сеть проверена. Откройте журнал'); }
        }
        advance();
    }
    function snapshot(v, event) {
        if (!v) { record(event + ' • нет видеоплеера'); return; }
        var buffered = 0, error = v.error && v.error.code;
        try { if (v.buffered && v.buffered.length) buffered = v.buffered.end(v.buffered.length - 1); } catch (ignore) {}
        record(event + ' • ' + Number(v.currentTime || 0).toFixed(1) + ' с • ' + (v.paused ? 'пауза' : 'запуск') +
            (typeof v.readyState === 'number' ? ' • ready=' + v.readyState + ' net=' + v.networkState + ' буфер до ' + buffered.toFixed(1) + ' с' : '') +
            (v.videoWidth ? ' • ' + v.videoWidth + '×' + v.videoHeight : '') +
            (error ? ' • ' + error + ' ' + (['','прервано','сеть','декодер','источник или формат'][error] || '') : ''));
    }
    function observeMedia(v, index) {
        var events = ['loadedmetadata','canplay','playing','waiting','stalled','pause','error','ended'];
        function change(e) { snapshot(v, e.type); }
        snapshot(v, tests[index].title);
        if (v && v.addEventListener) events.forEach(function (name) { v.addEventListener(name, change, false); });
        detach = function () {
            if (v && v.removeEventListener) events.forEach(function (name) { v.removeEventListener(name, change, false); });
            detach = function () {};
        };
    }
    var directOpen = false;
    function direct(url) {
        if (directOpen || (L.Player.opened && L.Player.opened())) return;
        var box = document.createElement('div'), v = document.createElement('video'), label = document.createElement('div');
        var timer, last = 0, closed = false, moved = false;
        directOpen = true;
        box.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:black;z-index:2147483646';
        v.style.cssText = 'width:100%;height:100%;object-fit:contain';
        label.style.cssText = 'position:absolute;bottom:5%;left:5%;color:white;background:#222;padding:8px;font-size:22px';
        function show(msg) {
            label.textContent = msg + ' • ОК — пуск/пауза • Назад — выход';
            record('HTML5 • ' + msg);
        }
        function close() {
            if (closed) return;
            closed = true;
            window.clearTimeout(timer);
            window.removeEventListener('keydown', key, true);
            window.removeEventListener('pagehide', close, false);
            v.onerror = v.ontimeupdate = v.onended = v.onwaiting = v.onloadedmetadata = null;
            try { v.pause(); v.removeAttribute('src'); v.load(); } catch (ignore) {}
            if (box.parentNode) box.parentNode.removeChild(box);
            directOpen = false;
        }
        function fail(e) { if (!closed) show('play: ' + (e && e.name || 'отказ')); }
        function startVideo() {
            try {
                var result = v.play();
                if (result && result.then) result.then(function () {}, fail);
            } catch (e) { fail(e); }
        }
        function key(e) {
            var k = e.keyCode || e.which;
            if ([13,19,415,10252,179,10009,8,27,413,37,39].indexOf(k) < 0) return;
            e.preventDefault(); e.stopImmediatePropagation();
            if (e.repeat) return;
            if ([10009,8,27,413].indexOf(k) >= 0) { close(); return; }
            if (k === 37 || k === 39) {
                if (isFinite(v.duration)) try { v.currentTime = Math.max(0, Math.min(v.duration, v.currentTime + (k === 37 ? -2 : 2))); } catch (ignore) {}
                return;
            }
            if (k === 415 || (k !== 19 && v.paused)) startVideo();
            else { v.pause(); show('Пауза'); }
        }
        box.appendChild(v); box.appendChild(label); document.body.appendChild(box);
        window.addEventListener('keydown', key, true);
        window.addEventListener('pagehide', close, false);
        show('Открытие видео');
        v.onloadedmetadata = function () { snapshot(v,'HTML5 метаданные'); };
        v.onwaiting = function () { snapshot(v,'HTML5 ожидание'); };
        v.onerror = function () {
            window.clearTimeout(timer);
            snapshot(v,'HTML5 ошибка');
            show('Ошибка MediaError ' + (v.error ? v.error.code : '?'));
        };
        v.ontimeupdate = function () {
            if (!v.paused && !v.seeking && v.currentTime > last && v.currentTime - last < 1.5) {
                if (!moved) { moved = true; snapshot(v,'HTML5 воспроизведение'); window.clearTimeout(timer); }
                label.textContent = 'HTML5 • ' + v.currentTime.toFixed(1) + ' с • Назад — выход';
            }
            last = v.currentTime;
        };
        v.onended = function () { record('HTML5 • конец видео'); close(); };
        timer = window.setTimeout(function () { snapshot(v,'HTML5 15 с'); show('Нет прогресса'); },15000);
        v.src = url;
        startVideo();
    }
    function status(test, message) {
        record(test.title + ' • ' + message);
        test.result = message;
        if (test.row) test.row.find('.settings-param__descr').text(message);
        notice(test.title + ' — ' + message);
    }
    function resetRemote() {
        detach();
        window.clearTimeout(watchdog);
        if (active && active.test && !progress && active.test.result === 'Запуск…') status(active.test, 'Остановлено до подтверждения');
        active = null;
    }
    function installRemote() {
        var api = L.PlayerVideo;
        if (!api || !api.listener || !L.Player.listener) return;
        L.Player.listener.follow('destroy', resetRemote);
        L.Player.listener.follow('close', resetRemote);
        L.Player.listener.follow('ready', function (data) {
            resetRemote();
            if (!data || !data.kino11) return;
            active = {test: tests[data.kinoTest]};
            lastTime = null;
            progress = false;
            if (active.test) observeMedia(api.video && api.video(), data.kinoTest);
            if (active.test) watchdog = window.setTimeout(function () {
                if (active && !progress) snapshot(api.video && api.video(), '12 с');
                if (active && !progress) status(active.test, 'Время не движется. Нажмите Play или ОК');
            }, 12000);
        });
        api.listener.follow('timeupdate', function (e) {
            if (!active || progress || !isFinite(e.current)) return;
            var now = Number(e.current);
            if (lastTime !== null && now > lastTime && now - lastTime < 3) {
                progress = true;
                window.clearTimeout(watchdog);
                if (active.test) status(active.test, 'Время видео движется');
            }
            lastTime = now;
        });
        api.listener.follow('error', function (e) {
            if (active && active.test && e.fatal) {
                window.clearTimeout(watchdog);
                snapshot(api.video && api.video(), 'Ошибка Lampa');
                status(active.test, 'Ошибка плеера');
            }
        });
        if (!window.addEventListener) return;
        window.addEventListener('keydown', function (e) {
            if (!active || !api.video || !L.Controller.enabled) return;
            var controller = L.Controller.enabled(), key = e.keyCode || e.which;
            if (!controller || controller.name !== 'player') return;
            var media = api.video(), command;
            if (!media) return;
            if (key === 415 || e.key === 'MediaPlay') command = 'play';
            else if (key === 19 || e.key === 'MediaPause') command = 'pause';
            else if (key === 10252 || key === 179 || e.key === 'MediaPlayPause') command = media.paused ? 'play' : 'pause';
            else if (key === 13 && (!progress || media.paused)) command = 'play';
            if (!command || typeof api[command] !== 'function') return;
            e.preventDefault();
            e.stopImmediatePropagation();
            if (active.test) record('Пульт ' + key + ' → ' + command);
            if (!e.repeat) api[command]();
        }, true);
    }
    function diagnostics() {
        var settings = L.SettingsApi;
        if (!settings || !settings.addComponent || !settings.addParam) return;
        settings.addComponent({component: 'kino11', name: 'Kino Online • Диагностика',
            icon: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5 3v18l15-9z"/></svg>'});
        function button(id, title, description, callback) {
            settings.addParam({component: 'kino11', param: {name: 'kino11_' + id, type: 'button'},
                field: {name: title, description: description},
                onRender: function (row) { if (id === 'log') reportRow = $(row); },
                onChange: callback});
        }
        button('direct', 'MP4 • jsDelivr • HTML5', 'Прямой запуск без XHR и плеера Lampa', function () { direct(tests[0].url); });
        button('network', 'Сравнить HTTPS GET', 'Один MP4 с jsDelivr и MDN без заголовка Range', network);
        button('log', 'Журнал диагностики', 'Последние 45 записей, новые сверху', function () {
            var previousController = L.Controller.enabled().name;
            if (!logRows.length) record('Встроенный каталог • вариантов: ' + embedded.entries.length);
            L.Select.show({title: 'Kino Online 1.1 • журнал', items: logRows.slice().reverse().map(function (line) {
                return {title: escape(line)};
            }), onBack: function () { L.Controller.toggle(previousController); },
                onSelect: function (item) { notice(item.title); }});
        });
        tests.forEach(function (test, index) {
            settings.addParam({component: 'kino11', param: {name: 'kino11_test_' + index, type: 'button'},
                field: {name: test.title, description: index === 2 ? 'Morevna Project • Пеппер и Морковка 6 • RU' : 'MDN Flower • тест изображения без речи'},
                onRender: function (row) {
                    test.row = $(row);
                    if (test.result) test.row.find('.settings-param__descr').text(test.result);
                },
                onChange: function () {
                    if (index === 2) { embedPlayer({format:'youtube',url:test.url}); return; }
                    if (directOpen) return;
                    status(test, 'Запуск…');
                    L.Player.play({kino11: true, kinoTest: index, title: test.title, url: test.url});
                }});
        });
    }
    function start() {
        if (state.started) return;
        L = window.Lampa; $ = window.jQuery || window.$;
        if (!L || !$ || !L.Listener || !L.Select || !L.Player || !L.Controller) { report('API_MISSING', 'Нет необходимых API Lampa'); return; }
        L.Listener.follow('full', onFull);
        var menu = $('<li class="menu__item selector kino-online-menu"><div class="menu__text">Открытый RU-каталог</div></li>');
        menu.on('hover:enter', browse);
        $('.menu .menu__list').first().append(menu);
        state.started = true;
        installRemote();
        diagnostics();
        report('READY', 'Откройте карточку фильма или сериала');
        notice('Kino Online 1.1 подключён');
    }
    window.KinoOnline = {state: state, filter: candidates, cancel: cancel, query: query, browse: browse};
    var attempts = 0;
    function boot() {
        if (window.Lampa && window.Lampa.Listener) {
            if (window.appready) start();
            else window.Lampa.Listener.follow('app', function (event) { if (event.type === 'ready') start(); });
        } else if (++attempts < 120) window.setTimeout(boot, 500);
        else report('LAMPA_MISSING', 'Lampa не появилась за 60 секунд');
    }
    boot();
}(window));
