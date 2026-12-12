/* Kino Online: ES5, static authorized catalog, no local server. */
(function (window) {
    'use strict';
    if (window.KinoOnline) return;
    var base = 'https://tugwoi.github.io/lampa-online/';
    var scripts = document.getElementsByTagName('script');
    var i, match;
    for (i = scripts.length - 1; i >= 0; i--) {
        match = (scripts[i].src || '').match(/^((?:https:\/\/[^?#]+|http:\/\/127\.0\.0\.1:[0-9]+[^?#]*)\/)kino\.js(?:[?#]|$)/);
        if (match) { base = match[1]; break; }
    }
    var state = {version: '0.6.0', started: false, code: 'LOADED', count: 0};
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
        if (card.id == null || card.id === '') return result;
        var type = card.media_type || (card.first_air_date || card.name ? 'tv' : 'movie');
        var namespace = card.source || 'tmdb';
        for (var n = 0; n < entries.length; n++) {
            var item = entries[n], source = null;
            if (!item || item.mediaType !== type) continue;
            var identity = item.cardId != null && String(item.cardId) === String(card.id) && item.cardSource === namespace;
            if (!identity && Array.isArray(item.reviewedTitles) && item.year && String(card.release_date || card.first_air_date || '').slice(0, 4) === String(item.year)) {
                for (var t = 0; t < item.reviewedTitles.length; t++) {
                    var alias = normalize(item.reviewedTitles[t]);
                    if (alias && (alias === normalize(card.title || card.name) || alias === normalize(card.original_title || card.original_name))) identity = true;
                }
            }
            if (!identity) continue;
            if (!russian(item.audioLanguages) || !https(item.url)) continue;
            if (item.audioLanguages.length !== 1) continue;
            if (item.format !== 'mp4' && item.format !== 'hls' && item.format !== 'webm' && item.format !== 'youtube') continue;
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
    function play(item, ticket) {
        if (ticket !== generation) return;
        if (item.format === 'youtube' && (!L.PlayerVideo || !L.PlayerVideo.verifyTube || !L.PlayerVideo.verifyTube(item.url))) {
            report('YOUTUBE_UNSUPPORTED', 'Эта версия Lampa не поддерживает встроенный YouTube. Выберите прямой WebM-вариант, если он есть.');
            notice(state.message); return;
        }
        var failed = false;
        closingForPlayback = true;
        if (L.Select.closeAll) L.Select.closeAll();
        else if (L.Select.close) L.Select.close();
        closingForPlayback = false;
        L.Controller.toggle('content');
        report('PLAY_REQUESTED', 'Видео передано плееру; воспроизведение ещё не подтверждено');
        L.Player.play({kino06: true, title: item.title || 'Kino Online', url: item.url, error: function () {
            if (failed || ticket !== generation) return;
            failed = true;
            report('PLAYBACK_ERROR', 'Плеер не смог открыть видео. Проверьте доступность источника и поддержку формата телевизором.');
            notice(state.message);
        }});
    }
    function select(items, ticket, back) {
        L.Select.show({title: 'Kino Online • русское аудио', items: items,
            onBack: function () { if (!closingForPlayback) { if (back) back(); else L.Controller.toggle('content'); } },
            onSelect: function (selected) {
                if (ticket !== generation) return;
                var item = selected.stream;
                if (!item.attribution) { play(item, ticket); return; }
                L.Select.show({title: 'Источник и авторы', items: [{title: 'Смотреть: ' + escape(item.title),
                    subtitle: escape(item.attribution + ' • ' + item.license + ' • ' + item.licenseUrl + ' • ' + item.permissionUrl + ' • Видео без изменений')}],
                    onBack: function () { if (!closingForPlayback && ticket === generation) select(items, ticket, back); },
                    onSelect: function () { play(item, ticket); }});
            }});
    }
    function browse() {
        cancel();
        var ticket = generation;
        getJSON(base + 'catalog.json', ticket, function (error, catalog) {
            if (error) { report(error, 'Каталог недоступен: ' + error); notice(state.message); return; }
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
    function getJSON(url, ticket, callback) {
        var xhr = new XMLHttpRequest(), done = false;
        function finish(code, data) {
            if (done) return;
            done = true;
            window.clearTimeout(timer);
            if (ticket !== generation) return;
            callback(code, data);
        }
        var timer = window.setTimeout(function () { finish('TIMEOUT'); xhr.abort(); }, 15000);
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
    function search(card, context) {
        cancel();
        var ticket = generation;
        state.count = 0;
        state.errors = [];
        notice('Поиск видео с русской озвучкой…');
        getJSON(base + 'catalog.json', ticket, function (error, catalog) {
            if (error) {
                report(error, error === 'HTTP_404' ? '404: catalog.json отсутствует в опубликованной папке' : 'Каталог недоступен: ' + error + '. Проверьте сеть, CORS и TLS.');
                notice(state.message); return;
            }
            var items;
            try { items = candidates(catalog, card, context); }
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
        if (event.type === 'start') { cancel(); return; }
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
        {title: 'MP4 / H.264', url: 'https://developer.mozilla.org/shared-assets/videos/flower.mp4'},
        {title: 'WebM / VP8', url: 'https://developer.mozilla.org/shared-assets/videos/flower.webm'},
        {title: 'YouTube / русский', url: 'https://www.youtube.com/watch?v=iY2cuLJHAAA'}
    ];
    var logRows = [], reportRow, detach = function () {}, nativeStop, probing = false;
    function record(line) {
        logRows.push(String(line).slice(0, 190));
        if (logRows.length > 45) logRows.shift();
        if (reportRow) reportRow.find('.settings-param__descr').text(line);
    }
    function avInfo() {
        try {
            var av = window.webapis && window.webapis.avplay;
            if (!av) return {text: 'AVPlay не виден в окне Lampa'};
            var methods = ['getState','open','setListener','setDisplayRect','prepareAsync','play','pause','stop','close','getCurrentTime'];
            for (var i = 0; i < methods.length; i++) {
                if (typeof av[methods[i]] !== 'function') return {text: 'AVPlay без ' + methods[i]};
            }
            var phase = av.getState();
            return {text: 'AVPlay ' + phase, api: phase === 'NONE' ? av : null};
        } catch (e) { return {text: 'AVPlay: ' + e.name}; }
    }
    function capabilities() {
        var v = document.createElement('video');
        record('Окно: ' + (window.top === window ? 'основное' : 'вложенное') + ' • ' + avInfo().text);
        ['video/mp4; codecs="avc1.42E01E"', 'audio/mp4; codecs="mp4a.40.2"', 'video/webm; codecs="vp8"', 'audio/webm; codecs="vorbis"'].forEach(function (mime) {
            record(mime + ' → ' + (v.canPlayType && v.canPlayType(mime) || 'не заявлено'));
        });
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
            x.setRequestHeader('Range', 'bytes=0-1023');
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
        capabilities();
        notice('Проверка сети. Результаты появятся в журнале');
        var queue = [['Каталог', base + 'catalog.json'], ['MP4 MDN', tests[0].url], ['WebM MDN', tests[1].url],
            ['Мост YouTube (Pages)', 'https://yumata.github.io/lampa/youtube.html']];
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
        function bridge(e) {
            if (e.origin !== 'https://yumata.github.io' || !e.data) return;
            var frames = document.getElementsByTagName('iframe'), i, m = e.data;
            for (i = 0; i < frames.length; i++) {
                if (frames[i].contentWindow !== e.source || frames[i].src.indexOf('videoId=iY2cuLJHAAA') < 0) continue;
                if (m.type === 'bridgeReady' || m.type === 'ready') record('YouTube ' + m.type);
                if (m.type === 'stateChange' || m.type === 'error') record('YouTube ' + m.type + ' ' + Number(m.data && (m.type === 'error' ? m.data.error : m.data.state)));
            }
        }
        snapshot(v, tests[index].title);
        if (index === 2) window.addEventListener('message', bridge, false);
        else if (v && v.addEventListener) events.forEach(function (name) { v.addEventListener(name, change, false); });
        detach = function () {
            if (index === 2) window.removeEventListener('message', bridge, false);
            else if (v && v.removeEventListener) events.forEach(function (name) { v.removeEventListener(name, change, false); });
            detach = function () {};
        };
    }
    function nativeTest() {
        var info = avInfo(), av = info.api, obj, owned = false, closed = false, timer, previous = 0, seen = false;
        record(info.text);
        if (!av || nativeStop || (L.Player.opened && L.Player.opened())) { notice(info.text + ' • тест не запущен'); return; }
        function end(reason) {
            if (closed) return;
            closed = true;
            window.clearInterval(timer);
            window.removeEventListener('keydown', key, true);
            window.removeEventListener('pagehide', leave, false);
            if (owned) {
                try { if (/^(PLAYING|PAUSED)$/.test(av.getState())) av.stop(); } catch (ignore) {}
                try { av.close(); } catch (e) { record('AVPlay close ' + e.name); }
            }
            if (obj && obj.parentNode) obj.parentNode.removeChild(obj);
            nativeStop = null;
            record('AVPlay • ' + reason);
            notice('AVPlay • ' + reason);
        }
        function leave() { end('выход'); }
        function key(e) {
            var k = e.keyCode || e.which;
            if ([13, 19, 415, 10252, 10009, 8, 27, 413].indexOf(k) < 0) return;
            e.preventDefault(); e.stopImmediatePropagation();
            if (e.repeat) return;
            if ([10009, 8, 27, 413].indexOf(k) >= 0) { leave(); return; }
            try {
                var phase = av.getState();
                if (phase === 'PLAYING' && k !== 415) av.pause();
                else if (phase === 'PAUSED' && k !== 19) av.play();
            } catch (err) { end(err.name); }
        }
        var start = new Date().getTime();
        try {
            obj = document.createElement('object');
            obj.setAttribute('type','application/avplayer');
            obj.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483646';
            document.body.appendChild(obj);
            av.open(tests[0].url);
            owned = true;
            nativeStop = leave;
            window.addEventListener('keydown', key, true);
            window.addEventListener('pagehide', leave, false);
            timer = window.setInterval(function () {
                if (new Date().getTime() - start > 25000) { end(seen ? 'тест завершён' : 'таймаут без прогресса'); return; }
                try {
                    if (av.getState() !== 'PLAYING') return;
                    var t = av.getCurrentTime();
                    if (t > previous && !seen) { seen = true; record('AVPlay PLAYING ' + t + ' мс'); }
                    previous = t;
                } catch (e) { end(e.name); }
            }, 350);
            av.setListener({
                onbufferingstart: function () { if (!closed) record('AVPlay буферизация'); },
                onbufferingcomplete: function () { if (!closed) record('AVPlay буфер готов'); },
                onerror: function (code) { end('ошибка ' + code); },
                onstreamcompleted: function () { end(seen ? 'время двигалось, конец' : 'конец без замера'); }
            });
            av.setDisplayRect(0, 0, 1920, 1080);
            av.prepareAsync(function () {
                if (closed) return;
                try { record('AVPlay ' + av.getState()); av.play(); } catch (e) { end('play ' + e.name); }
            }, function (e) { end('prepare ' + (e && e.name || e || 'ошибка')); });
        } catch (e) { end('инициализация ' + e.name); }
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
            if (!data || !data.kino06) return;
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
        settings.addComponent({component: 'kino06', name: 'Kino Online • Диагностика',
            icon: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M5 3v18l15-9z"/></svg>'});
        function button(id, title, description, callback) {
            settings.addParam({component: 'kino06', param: {name: 'kino06_' + id, type: 'button'},
                field: {name: title, description: description},
                onRender: function (row) { if (id === 'log') reportRow = $(row); },
                onChange: callback});
        }
        button('info', 'Возможности ТВ', 'Проверить кодеки и AVPlay без запуска видео', function () {
            capabilities(); notice(avInfo().text + ' • см. журнал');
        });
        button('network', 'Сеть и загрузка', 'Каталог, файлы MDN и мост YouTube', network);
        button('log', 'Журнал диагностики', 'Последние 45 записей, новые сверху', function () {
            var previousController = L.Controller.enabled().name;
            if (!logRows.length) capabilities();
            L.Select.show({title: 'Kino Online 0.6 • журнал', items: logRows.slice().reverse().map(function (line) {
                return {title: escape(line)};
            }), onBack: function () { L.Controller.toggle(previousController); },
                onSelect: function (item) { notice(item.title); }});
        });
        button('native', 'Samsung AVPlay • MP4', 'Только если доступен • ОК — пауза • Назад — выход • до 25 с', nativeTest);
        tests.forEach(function (test, index) {
            settings.addParam({component: 'kino06', param: {name: 'kino06_test_' + index, type: 'button'},
                field: {name: test.title, description: index === 2 ? 'Morevna Project • Пеппер и Морковка 6 • RU' : 'MDN Flower • тест изображения без речи'},
                onRender: function (row) {
                    test.row = $(row);
                    if (test.result) test.row.find('.settings-param__descr').text(test.result);
                },
                onChange: function () {
                    if (index === 2 && (!L.PlayerVideo || !L.PlayerVideo.verifyTube || !L.PlayerVideo.verifyTube(test.url))) {
                        status(test, 'Нет адаптера YouTube'); return;
                    }
                    if (nativeStop) return;
                    status(test, 'Запуск…');
                    L.Player.play({kino06: true, kinoTest: index, title: test.title, url: test.url});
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
        notice('Kino Online подключён. Откройте карточку фильма.');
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
