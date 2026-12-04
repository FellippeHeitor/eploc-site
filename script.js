document.addEventListener('DOMContentLoaded', () => {

    // Menu mobile (drawer aberto/fechado via atributo hidden)
    const navToggle = document.querySelector('.nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    if (navToggle && mobileNav) {
        function openMobileNav() {
            mobileNav.hidden = false;
            navToggle.setAttribute('aria-expanded', 'true');
            mobileNav.querySelector('a').focus();
        }

        function closeMobileNav() {
            mobileNav.hidden = true;
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.focus();
        }

        navToggle.addEventListener('click', () => {
            if (mobileNav.hidden) {
                openMobileNav();
            } else {
                closeMobileNav();
            }
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMobileNav);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !mobileNav.hidden) {
                closeMobileNav();
            }
        });
    }

    // Esconde o skeleton do formulário embutido assim que o iframe carrega
    const formWrapper = document.querySelector('.form-wrapper');
    const formIframe = formWrapper && formWrapper.querySelector('iframe');

    if (formIframe) {
        formIframe.addEventListener('load', () => {
            formWrapper.classList.add('is-loaded');
        });
    }

    // A extensão abre esta página com ?versao=&navegador=; repassa os dois
    // para os campos "Dados técnicos" do formulário (ids em data-campo-*),
    // no iframe e no link "Abrir em tela cheia". Só esses dois parâmetros,
    // cortados, viram texto pré-preenchido nos campos.
    if (formIframe) {
        const params = new URLSearchParams(window.location.search);
        const campos = [
            [formIframe.dataset.campoVersao, params.get('versao')],
            [formIframe.dataset.campoNavegador, params.get('navegador')],
        ].filter(([campo, valor]) => campo && valor);

        if (campos.length > 0) {
            const preencher = (url) => {
                url.searchParams.set('usp', 'pp_url');
                for (const [campo, valor] of campos) {
                    url.searchParams.set(campo, valor.slice(0, 100));
                }
                return url.toString();
            };

            const urlIframe = new URL(formIframe.src);
            formIframe.src = preencher(urlIframe);

            const linkTelaCheia = document.querySelector('.form-fullscreen a');
            if (linkTelaCheia) linkTelaCheia.href = preencher(new URL(linkTelaCheia.href));
        }
    }

    // Tempo de casa no TJMG (desde janeiro de 2008): o Jekyll grava o valor da data
    // do build, e aqui ele é recalculado para não envelhecer entre um push e outro
    document.querySelectorAll('[data-anos-desde]').forEach(el => {
        el.textContent = new Date().getFullYear() - Number(el.dataset.anosDesde);
    });

    // Os termos ficavam numa aba de #docs (index.html#terms); links antigos,
    // inclusive os da extensão, seguem para a página própria
    if (location.hash === '#terms' && document.getElementById('docs')) {
        location.replace('termos');
        return;
    }

    // Acordeões de #detalhes: cada grupo mostra quantos itens tem, já fechado
    document.querySelectorAll('.detail-group > summary').forEach(summary => {
        const total = summary.parentElement.querySelectorAll('.detail-list > li').length;
        if (!total) return;
        const badge = document.createElement('span');
        badge.className = 'detail-count';
        badge.textContent = total;
        badge.setAttribute('aria-label', total + (total === 1 ? ' item' : ' itens'));
        summary.appendChild(badge);
    });

    // Depoimentos: no desktop, os marcados com .is-extra ficam atrás de um botão
    // (no celular, o trilho mostra todos e o CSS esconde o botão)
    document.querySelectorAll('.testimonials').forEach((list, index) => {
        const extras = list.querySelectorAll('.is-extra');
        if (!extras.length) return;
        list.id = list.id || 'depoimentos-lista-' + index;

        const wrapper = document.createElement('p');
        wrapper.className = 'testimonials-more';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn-ghost';
        button.textContent = 'Ver mais ' + extras.length + (extras.length === 1 ? ' depoimento' : ' depoimentos');
        button.setAttribute('aria-controls', list.id);
        button.setAttribute('aria-expanded', 'false');
        button.addEventListener('click', () => {
            list.classList.add('is-expanded');
            wrapper.remove();
            extras[0].tabIndex = -1;
            extras[0].focus({ preventScroll: true });
        });
        wrapper.appendChild(button);
        list.after(wrapper);
    });

    // Links para um item dentro de um acordeão de #detalhes (ex.: faixa "Novidades")
    // abrem o <details> antes de rolar até ele
    function openDetailsFor(hash) {
        const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
        const details = target && target.closest('details');
        if (details) details.open = true;
        return target;
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', () => openDetailsFor(link.getAttribute('href')));
    });

    if (location.hash) {
        const hashTarget = openDetailsFor(location.hash);
        if (hashTarget && hashTarget.closest('details')) hashTarget.scrollIntoView();
    }

    // Reproduz a animação do hero e os vídeos da faixa #demo apenas quando visíveis, e
    // pausa fora da tela (evita download/CPU desnecessários e respeita prefers-reduced-motion)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const galleryVideos = document.querySelectorAll('.g-card video, .hero-demo video');

    if (galleryVideos.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const video = entry.target;
                if (entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { threshold: 0.35 });

        galleryVideos.forEach(video => observer.observe(video));
    }

    // Abre imagens e animações em um modal, em tamanho real: a do hero, as da faixa #demo
    // e as declaradas em data-clip="<arquivo> [<arquivo>...]" nos cards e itens
    // de #detalhes, que ganham um botão "Ver animação"/"Ver imagem"
    const galleryVideoCards = document.querySelectorAll('.gallery .g-card video, .hero-demo video');
    const clipHosts = document.querySelectorAll('[data-clip]');
    const imgModal = document.getElementById('img-modal');
    const imgModalContent = document.getElementById('img-modal-content');
    const imgModalVideo = document.getElementById('img-modal-video');
    const imgModalClose = document.querySelector('.img-modal-close');
    let lastFocusedElement = null;

    const VIDEO_TYPES = { webm: 'video/webm', mp4: 'video/mp4' };
    const videoType = (src) => VIDEO_TYPES[src.split('.').pop().toLowerCase()];

    function showModalImage(src, alt, qr = false) {
        lastFocusedElement = document.activeElement;
        imgModalContent.classList.toggle('is-qr', qr);
        imgModalVideo.pause();
        imgModalVideo.removeAttribute('src');
        imgModalVideo.innerHTML = '';
        imgModalVideo.hidden = true;
        imgModalContent.src = src;
        imgModalContent.alt = alt;
        imgModalContent.hidden = false;
        imgModal.hidden = false;
        imgModalClose.focus();
    }

    function showModalVideo(sources, label) {
        lastFocusedElement = document.activeElement;
        imgModalContent.hidden = true;
        imgModalContent.src = '';
        imgModalVideo.innerHTML = '';
        sources.forEach(({ src, type }) => {
            const source = document.createElement('source');
            source.src = src;
            source.type = type;
            imgModalVideo.appendChild(source);
        });
        if (label) imgModalVideo.setAttribute('aria-label', label);
        imgModalVideo.load();
        imgModalVideo.hidden = false;
        imgModal.hidden = false;
        imgModalVideo.play().catch(() => {});
        imgModalClose.focus();
    }

    function openVideoModal(video) {
        video.pause();
        const sources = [...video.querySelectorAll('source')].map(source => ({ src: source.src, type: source.type }));
        showModalVideo(sources, video.getAttribute('aria-label'));
    }

    function closeImgModal() {
        imgModal.hidden = true;
        imgModalContent.src = '';
        imgModalVideo.pause();
        imgModalVideo.removeAttribute('src');
        imgModalVideo.innerHTML = '';
        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    // QR Code Pix: a miniatura é pequena demais para escanear; abre em tamanho real
    const pixQr = document.querySelector('.pix-qr');

    if ((galleryVideoCards.length || clipHosts.length || pixQr) && imgModal) {
        if (pixQr) {
            const qrImg = pixQr.querySelector('img');
            pixQr.addEventListener('click', () => showModalImage(qrImg.src, qrImg.alt, true));
        }

        galleryVideoCards.forEach(video => {
            video.addEventListener('click', () => openVideoModal(video));
            video.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openVideoModal(video);
                }
            });
        });

        clipHosts.forEach(host => {
            const files = host.dataset.clip.trim().split(/\s+/);
            const isVideo = Boolean(videoType(files[0]));
            const title = (host.querySelector('h3, strong') || host).textContent.trim().replace(/\.$/, '');

            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'video-link';
            button.innerHTML = isVideo
                ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"></path></svg>Ver animação'
                : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect></svg>Ver imagem';
            button.setAttribute('aria-label', (isVideo ? 'Ver animação: ' : 'Ver imagem: ') + title);
            button.addEventListener('click', () => {
                if (isVideo) {
                    showModalVideo(files.map(src => ({ src, type: videoType(src) })), title);
                } else {
                    showModalImage(files[0], title);
                }
            });

            (host.classList.contains('feature-card') ? host : host.querySelector('span') || host).appendChild(button);
        });

        imgModalClose.addEventListener('click', closeImgModal);

        imgModal.addEventListener('click', (e) => {
            if (e.target === imgModal) {
                closeImgModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !imgModal.hidden) {
                closeImgModal();
            }
        });
    }

    // Tutoriais em vídeo: montados a partir de videos.json (mesmo arquivo que a
    // extensão lê) + videos-meta.json (títulos e temas). Só entram os ids com URL
    // preenchida; sem nenhum vídeo (ou sem rede), a seção e seus links ficam ocultos.
    const videoGrid = document.getElementById('video-grid');
    const videoCount = document.getElementById('video-count');
    const videoModal = document.getElementById('video-modal');
    const videoModalFrame = document.getElementById('video-modal-frame');
    const videoModalClose = videoModal && videoModal.querySelector('.video-modal-close');
    let videoTrigger = null;

    function parseYouTube(rawUrl) {
        try {
            const url = new URL(rawUrl);
            const host = url.hostname.replace(/^(www|m)\./, '');
            let id = null;
            let portrait = false;

            if (host === 'youtu.be') {
                id = url.pathname.slice(1);
            } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
                const match = url.pathname.match(/^\/(shorts|embed|live)\/([\w-]+)/);
                if (match) {
                    id = match[2];
                    portrait = match[1] === 'shorts';
                } else if (url.pathname === '/watch') {
                    id = url.searchParams.get('v');
                }
            }
            if (!id || !/^[\w-]{6,}$/.test(id)) return null;

            // t=90, t=90s ou t=1m30s
            let start = 0;
            const t = url.searchParams.get('t') || url.searchParams.get('start');
            const parts = t && t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
            if (parts) start = (+parts[1] || 0) * 3600 + (+parts[2] || 0) * 60 + (+parts[3] || 0);

            return { id, portrait, start };
        } catch (e) {
            return null;
        }
    }

    function openTutorialModal(video, trigger) {
        videoTrigger = trigger;
        let src = 'https://www.youtube.com/embed/' + encodeURIComponent(video.id) + '?autoplay=1&rel=0';
        if (video.start) src += '&start=' + video.start;

        const iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.title = video.title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;

        videoModalFrame.classList.toggle('is-portrait', video.portrait);
        videoModalFrame.replaceChildren(iframe);
        videoModal.hidden = false;
        videoModalClose.focus();
    }

    function closeTutorialModal() {
        videoModal.hidden = true;
        videoModalFrame.replaceChildren();
        if (videoTrigger) videoTrigger.focus();
    }

    function buildVideoCard(item) {
        const isEmbeddable = Boolean(item.yt);
        const card = document.createElement(isEmbeddable ? 'button' : 'a');
        card.className = 'tut-card';
        if (isEmbeddable) {
            card.type = 'button';
        } else {
            card.href = item.url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
        }
        if (item.yt && item.yt.portrait) card.classList.add('is-portrait');
        card.innerHTML =
            '<span class="tut-poster">' +
                '<span class="tut-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"></path></svg></span>' +
            '</span>' +
            '<span class="tut-text"><span class="tut-title"></span><span class="tut-group"></span></span>';
        card.querySelector('.tut-group').textContent = item.group;
        card.querySelector('.tut-title').textContent = item.title;

        // Thumbnail local (assets/thumbs/, baixada por scripts/fetch-thumbnails.mjs);
        // enquanto não existir, fica o fundo em gradiente
        if (item.yt) {
            const thumb = document.createElement('img');
            thumb.className = 'tut-thumb';
            thumb.src = 'assets/thumbs/' + item.yt.id + '.jpg';
            thumb.alt = '';
            thumb.loading = 'lazy';
            thumb.decoding = 'async';
            thumb.addEventListener('error', () => thumb.remove());
            card.querySelector('.tut-poster').prepend(thumb);
        }
        card.title = item.title;
        card.setAttribute('aria-label', 'Assistir: ' + item.title + (isEmbeddable ? '' : ' (abre em nova aba)'));

        if (isEmbeddable) {
            card.addEventListener('click', () => openTutorialModal({ ...item.yt, title: item.title }, card));
        }
        return card;
    }

    // Trilhos com rolagem lateral (galeria #tutoriais): botões ‹ › rolam quase uma
    // tela e ficam desativados nas pontas. No celular, os botões somem e vale o arraste.
    function setupRail(rail) {
        const buttons = document.querySelectorAll('.rail-btn[data-rail="' + rail.id + '"]');
        if (!buttons.length) return;

        const update = () => {
            const max = rail.scrollWidth - rail.clientWidth - 1;
            buttons.forEach(btn => {
                btn.disabled = btn.dataset.dir < 0 ? rail.scrollLeft <= 0 : rail.scrollLeft >= max;
            });
            rail.classList.toggle('at-end', rail.scrollLeft >= max);
        };

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                rail.scrollBy({ left: Number(btn.dataset.dir) * rail.clientWidth * 0.8, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            });
        });
        rail.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        update();
    }

    // Botões "Ver vídeo" nos cards de recursos e itens de detalhes que declaram
    // data-video="<id do script>": só aparecem quando o id tem URL em videos.json.
    function attachVideoLinks(items) {
        const byId = new Map(items.map(item => [item.id, item]));

        document.querySelectorAll('[data-video]').forEach(host => {
            const item = byId.get(host.dataset.video);
            if (!item) return;

            const link = document.createElement(item.yt ? 'button' : 'a');
            link.className = 'video-link';
            link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"></path></svg>Ver vídeo';
            link.setAttribute('aria-label', 'Ver vídeo: ' + item.title + (item.yt ? '' : ' (abre em nova aba)'));

            if (item.yt) {
                link.type = 'button';
                link.addEventListener('click', () => openTutorialModal({ ...item.yt, title: item.title }, link));
            } else {
                link.href = item.url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
            }

            (host.classList.contains('feature-card') ? host : host.querySelector('span') || host).appendChild(link);
        });
    }

    async function loadVideoGallery() {
        const [videos, meta] = await Promise.all([
            fetch('videos.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}),
            fetch('videos-meta.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({}))
        ]);

        // Ordem: a do videos-meta.json (agrupada por tema); ids sem metadados vão ao final
        const metaOrder = Object.keys(meta);
        const items = Object.entries(videos)
            .filter(([, url]) => typeof url === 'string' && url.trim())
            .map(([id, url]) => ({
                id,
                url: url.trim(),
                title: (meta[id] && meta[id].name) || id,
                group: (meta[id] && meta[id].group) || 'Outros',
                yt: parseYouTube(url.trim())
            }))
            .sort((a, b) => {
                const ia = metaOrder.indexOf(a.id);
                const ib = metaOrder.indexOf(b.id);
                return (ia < 0 ? Infinity : ia) - (ib < 0 ? Infinity : ib);
            });

        if (!items.length) return;

        attachVideoLinks(items);
        if (!videoGrid) return;

        // Um vídeo que mostra mais de uma funcionalidade vira um card só, com os títulos juntos
        const byVideo = new Map();
        items.forEach(item => {
            const key = item.yt ? item.yt.id + '@' + item.yt.start : item.url;
            const first = byVideo.get(key);
            if (first) first.title += ' · ' + item.title;
            else byVideo.set(key, { ...item });
        });
        const unique = [...byVideo.values()];

        videoGrid.replaceChildren(...unique.map(buildVideoCard));
        if (videoCount) videoCount.textContent = unique.length;
        document.querySelectorAll('[data-needs-videos]').forEach(el => { el.hidden = false; });
        setupRail(videoGrid);
    }

    // Botão "Copiar chave Pix" (seção #sobre)
    document.querySelectorAll('.pix-copiar').forEach(botao => {
        const rotulo = botao.textContent;
        botao.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(botao.dataset.pix);
                botao.textContent = 'Chave copiada!';
            } catch {
                botao.textContent = 'Não foi possível copiar';
            }
            setTimeout(() => { botao.textContent = rotulo; }, 2000);
        });
    });

    // Páginas sem a galeria #tutoriais (ex.: migracao-pje.html) só usam os botões "Ver vídeo"
    if (videoModal) {
        loadVideoGallery().catch(() => {});

        videoModalClose.addEventListener('click', closeTutorialModal);
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) closeTutorialModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !videoModal.hidden) closeTutorialModal();
        });
    }

});
