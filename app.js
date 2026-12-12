const entryRegistry = new Map();
const iconElements = new Map();
let activeModalId = null;
let splashIndex = 0;

function init() {
    renderSiteChrome();
    initPanorama();
    initSplash();
    initStickyNav();
    renderSection("experience-list", PORTFOLIO_DATA.experience);
    renderSection("education-list", PORTFOLIO_DATA.education);
    renderSection("projects-list", PORTFOLIO_DATA.projects);
    hydrateModrinthIcons();
    renderAbout();
    renderContact();
    initModal();
    openFromHash();
}

function renderSiteChrome() {
    const site = PORTFOLIO_DATA.site;
    const sections = PORTFOLIO_DATA.sections;
    const contact = PORTFOLIO_DATA.contact;

    document.title = site.tabTitle;
    document.getElementById("meta-description").setAttribute("content", site.description);
    if (site.favicon)
        document.getElementById("site-favicon").setAttribute("href", site.favicon);

    const isEasterEgg = site.easterEggTitle && Math.random() < 0.0001;
    document.getElementById("site-title").textContent = isEasterEgg ? site.easterEggTitle : site.logoTitle;
    document.getElementById("site-subtitle").textContent = site.subtitle;
    document.getElementById("nav-brand").textContent = site.navBrand;
    document.getElementById("corner-left").textContent = site.cornerLeft;
    document.getElementById("corner-right").textContent = site.cornerRight;

    document.getElementById("hero-github").href = contact.github;
    document.getElementById("hero-linkedin").href = contact.linkedin;

    document.getElementById("experience-heading").textContent = sections.experience.heading;
    document.getElementById("experience-hint").textContent = sections.experience.hint;
    document.getElementById("education-heading").textContent = sections.education.heading;
    document.getElementById("education-hint").textContent = sections.education.hint;
    document.getElementById("projects-heading").textContent = sections.projects.heading;
    document.getElementById("projects-hint").textContent = sections.projects.hint;
    document.getElementById("about-heading").textContent = sections.about.heading;
}

function initPanorama() {
    const container = document.getElementById("panorama-layer");
    const cfg = PORTFOLIO_DATA.panorama;

    if (cfg.mode === "cubemap" && cfg.cubemap.length === 6) {
        initWebGLPanorama(container, cfg.cubemap);
    } else if (cfg.mode === "wide" && cfg.wideImage) {
        const track = document.createElement("div");
        track.className = "pano-wide-track";

        for (let i = 0; i < 2; i++) {
            const img = document.createElement("img");
            img.src = cfg.wideImage;
            img.alt = "";
            img.className = "pano-wide-img";
            track.appendChild(img);
        }

        container.appendChild(track);
    }
}

function initWebGLPanorama(container, urls) {
    const canvas = document.createElement("canvas");
    canvas.className = "pano-canvas";
    container.appendChild(canvas);

    const gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        preserveDrawingBuffer: true
    });
    if (!gl)
        return;

    const vertSrc = `
        attribute vec2 a_pos;
        varying vec2 v_ndc;
        void main() {
            v_ndc = a_pos;
            gl_Position = vec4(a_pos, 0.0, 1.0);
        }
    `;

    const fragSrc = `
        precision mediump float;
        varying vec2 v_ndc;
        uniform samplerCube u_skybox;
        uniform float u_aspect;
        uniform float u_yaw;
        uniform float u_pitch;

        void main() {
            float tanHalfFov = 0.78;
            vec3 ray = vec3(v_ndc.x * u_aspect * tanHalfFov, v_ndc.y * tanHalfFov, 1.0);

            float cp = cos(u_pitch);
            float sp = sin(u_pitch);
            ray = vec3(
                ray.x,
                ray.y * cp + ray.z * sp,
                -ray.y * sp + ray.z * cp
            );

            float cy = cos(u_yaw);
            float sy = sin(u_yaw);
            ray = vec3(
                ray.x * cy + ray.z * sy,
                ray.y,
                -ray.x * sy + ray.z * cy
            );

            gl_FragColor = vec4(textureCube(u_skybox, ray).rgb, 1.0);
        }
    `;

    const compile = (type, src) => {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        return shader;
    };

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vertSrc));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragSrc));
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const aspectLoc = gl.getUniformLocation(program, "u_aspect");
    const yawLoc = gl.getUniformLocation(program, "u_yaw");
    const pitchLoc = gl.getUniformLocation(program, "u_pitch");

    const targets = [
        gl.TEXTURE_CUBE_MAP_POSITIVE_Z,
        gl.TEXTURE_CUBE_MAP_POSITIVE_X,
        gl.TEXTURE_CUBE_MAP_NEGATIVE_Z,
        gl.TEXTURE_CUBE_MAP_NEGATIVE_X,
        gl.TEXTURE_CUBE_MAP_POSITIVE_Y,
        gl.TEXTURE_CUBE_MAP_NEGATIVE_Y
    ];

    const images = new Array(6);
    let loaded = 0;

    const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const startRender = () => {
        const texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_CUBE_MAP, texture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);

        for (let i = 0; i < 6; i++)
            gl.texImage2D(targets[i], 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, images[i]);

        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        resize();
        window.addEventListener("resize", resize);

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let yaw = 0;
        let elapsed = 0;
        let lastTime = performance.now();

        const draw = now => {
            const dt = Math.min((now - lastTime) / 1000, 0.1);
            lastTime = now;

            if (!document.hidden && !reduceMotion) {
                elapsed += dt;
                yaw += dt * ((Math.PI * 2) / 220);
            }

            const pitch = -0.05 + Math.sin(elapsed * 0.12) * 0.04;
            gl.uniform1f(aspectLoc, canvas.width / canvas.height);
            gl.uniform1f(yawLoc, yaw);
            gl.uniform1f(pitchLoc, pitch);
            gl.drawArrays(gl.TRIANGLES, 0, 3);

            if (!reduceMotion)
                requestAnimationFrame(draw);
        };

        requestAnimationFrame(draw);
    };

    urls.forEach((url, i) => {
        const img = new Image();
        img.onload = () => {
            images[i] = img;
            loaded++;
            if (loaded === 6)
                startRender();
        };
        img.onerror = () => console.error(`Failed to load panorama face: ${url}`);
        img.src = url;
    });
}

function initSplash() {
    const splashEl = document.getElementById("splash-text");
    const splashes = PORTFOLIO_DATA.splashes;
    if (!splashes.length)
        return;

    splashIndex = Math.floor(Math.random() * splashes.length);
    splashEl.textContent = splashes[splashIndex];

    splashEl.addEventListener("click", () => {
        splashIndex = (splashIndex + 1) % splashes.length;
        splashEl.textContent = splashes[splashIndex];
    });
}

function initStickyNav() {
    const nav = document.getElementById("sticky-nav");
    const hero = document.getElementById("top");

    const observer = new IntersectionObserver(entries => {
        nav.classList.toggle("visible", !entries[0].isIntersecting);
    }, { threshold: 0.12 });

    observer.observe(hero);
}

function appendPlayOverlay(container) {
    const overlay = document.createElement("div");
    overlay.className = "play-overlay";
    overlay.setAttribute("aria-hidden", "true");

    const tri = document.createElement("span");
    tri.className = "play-triangle";
    overlay.appendChild(tri);
    container.appendChild(overlay);
}

function buildIcon(entry, container, includePlayOverlay = false) {
    container.innerHTML = "";
    container.classList.toggle("icon-contain", entry.iconFit === "contain");
    container.classList.toggle("icon-pixelated", Boolean(entry.iconPixelated));
    container.style.background = entry.iconBg || "";

    if (entry.icon) {
        const img = document.createElement("img");
        img.src = entry.icon;
        img.alt = `${entry.title} icon`;
        img.onerror = () => {
            container.classList.remove("icon-contain", "icon-pixelated");
            container.style.background = "";
            img.remove();
        };
        container.appendChild(img);
    } else {
        container.classList.remove("icon-contain", "icon-pixelated");
        container.style.background = "";
    }

    if (includePlayOverlay)
        appendPlayOverlay(container);
}

function applyHighlightStyle(el, tone) {
    el.className = "entry-highlight";
    if (tone === "green")
        el.classList.add("entry-highlight-green");
    else if (tone === "cherry")
        el.classList.add("entry-highlight-cherry");
    else if (tone === "todo")
        el.classList.add("entry-highlight-todo");
}

async function hydrateModrinthIcons() {
    for (const entry of entryRegistry.values()) {
        if (entry.icon || !entry.modrinthSlug)
            continue;

        try {
            const res = await fetch(`https://api.modrinth.com/v2/project/${encodeURIComponent(entry.modrinthSlug)}`);
            if (!res.ok)
                continue;
            const data = await res.json();
            if (!data.icon_url)
                continue;

            entry.icon = data.icon_url;
            const rowIcon = iconElements.get(entry.id);
            if (rowIcon)
                buildIcon(entry, rowIcon, true);
            if (activeModalId === entry.id)
                buildIcon(entry, document.getElementById("modal-icon"), false);
        } catch (err) {
            console.warn(`Could not fetch Modrinth icon for ${entry.modrinthSlug}`, err);
        }
    }
}

function getPreviewImage(item) {
    if (item.banner)
        return item.banner;
    if (item.media && item.media.screenshots && item.media.screenshots.length)
        return item.media.screenshots[0];
    if (item.media && item.media.youtubeId)
        return `https://i.ytimg.com/vi/${item.media.youtubeId}/hqdefault.jpg`;
    return "";
}

function createLinkButton(link, sizeClass) {
    const anchor = document.createElement("a");
    anchor.className = `mc-btn ${sizeClass}`;
    anchor.href = link.url;
    if (!link.url.startsWith("mailto:")) {
        anchor.target = "_blank";
        anchor.rel = "noopener";
    }
    anchor.textContent = link.label;
    return anchor;
}

function renderSection(containerId, items) {
    const container = document.getElementById(containerId);

    for (const item of items) {
        entryRegistry.set(item.id, item);

        const previewSrc = getPreviewImage(item);
        const row = document.createElement("article");
        row.className = previewSrc ? "entry-row has-preview" : "entry-row";
        row.tabIndex = 0;
        row.setAttribute("role", "button");
        row.setAttribute("aria-label", `Open details for ${item.title}`);

        const iconBox = document.createElement("div");
        iconBox.className = "entry-icon";
        buildIcon(item, iconBox, true);
        iconElements.set(item.id, iconBox);

        const main = document.createElement("div");
        main.className = "entry-main";

        const top = document.createElement("div");
        top.className = "entry-top";

        const titleWrap = document.createElement("div");
        titleWrap.className = "entry-title-wrap";

        const title = document.createElement("h3");
        title.className = "entry-title";
        title.textContent = item.title;
        titleWrap.appendChild(title);

        if (item.highlight) {
            const pill = document.createElement("span");
            applyHighlightStyle(pill, item.highlightTone);
            pill.textContent = item.highlight;
            titleWrap.appendChild(pill);
        }

        top.appendChild(titleWrap);

        if (item.date) {
            const dateEl = document.createElement("span");
            dateEl.className = "entry-date";
            dateEl.textContent = item.date;
            top.appendChild(dateEl);
        }

        const meta = document.createElement("div");
        meta.className = "entry-meta";
        meta.textContent = item.subtitle;

        const summary = document.createElement("p");
        summary.className = "entry-summary";
        summary.textContent = item.summary;

        main.append(top, meta, summary);

        if (item.links && item.links.length) {
            const linksBar = document.createElement("div");
            linksBar.className = "entry-links";

            for (const link of item.links) {
                const anchor = createLinkButton(link, "mc-btn-sm");
                anchor.addEventListener("click", e => e.stopPropagation());
                linksBar.appendChild(anchor);
            }

            main.appendChild(linksBar);
        }

        row.append(iconBox, main);

        if (previewSrc) {
            const preview = document.createElement("div");
            preview.className = "entry-preview";
            const img = document.createElement("img");
            img.src = previewSrc;
            img.alt = `${item.title} preview`;
            img.loading = "lazy";
            preview.appendChild(img);
            row.appendChild(preview);
        }

        row.addEventListener("click", () => openModal(item.id));
        row.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openModal(item.id);
            }
        });

        container.appendChild(row);
    }
}

function renderAbout() {
    const about = PORTFOLIO_DATA.about;
    const headshot = document.getElementById("about-headshot");
    headshot.src = about.headshot;
    headshot.alt = about.headshotAlt;
    document.getElementById("about-name").textContent = about.name;
    document.getElementById("about-bio").textContent = about.bio;

    const grid = document.getElementById("skills-grid");

    for (const group of PORTFOLIO_DATA.skills) {
        const card = document.createElement("div");
        card.className = "skill-card";

        const heading = document.createElement("h4");
        heading.textContent = group.category;

        const tags = document.createElement("div");
        tags.className = "skill-tags";

        for (const skill of group.items) {
            const pill = document.createElement("span");
            pill.className = "skill-tag";
            pill.textContent = skill;
            tags.appendChild(pill);
        }

        card.append(heading, tags);
        grid.appendChild(card);
    }
}

function renderContact() {
    const contact = PORTFOLIO_DATA.contact;
    const site = PORTFOLIO_DATA.site;

    document.getElementById("contact-heading").textContent = contact.heading;
    document.getElementById("contact-sub").textContent = contact.sub;

    const actions = document.getElementById("contact-actions");
    for (const link of contact.links)
        actions.appendChild(createLinkButton(link, "mc-btn-md"));

    const year = new Date().getFullYear();
    document.getElementById("footer-meta").textContent = `\u00A9 ${year} ${site.copyrightName} \u2022 ${site.domain}`;
}

function initModal() {
    const backdrop = document.getElementById("detail-modal");
    const closeBtn = document.getElementById("modal-close");

    closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", e => {
        if (e.target === backdrop)
            closeModal();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && !backdrop.hidden)
            closeModal();
    });

    window.addEventListener("hashchange", openFromHash);
}

function renderMediaStage(stage, item) {
    stage.innerHTML = "";

    if (item.type === "youtube") {
        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube-nocookie.com/embed/${item.value}`;
        iframe.title = "Project showcase video";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        stage.appendChild(iframe);
    } else if (item.type === "video") {
        const video = document.createElement("video");
        video.src = item.value;
        video.controls = true;
        stage.appendChild(video);
    } else {
        const img = document.createElement("img");
        img.src = item.value;
        img.alt = "Project screenshot";
        stage.appendChild(img);
    }
}

function openModal(id) {
    const entry = entryRegistry.get(id);
    if (!entry)
        return;

    activeModalId = id;
    const backdrop = document.getElementById("detail-modal");
    const body = document.getElementById("modal-body");
    const footer = document.getElementById("modal-footer");
    const highlightEl = document.getElementById("modal-highlight");

    buildIcon(entry, document.getElementById("modal-icon"), false);
    document.getElementById("modal-title").textContent = entry.title;
    document.getElementById("modal-subtitle").textContent = entry.date
        ? `${entry.subtitle} • ${entry.date}`
        : entry.subtitle;

    if (entry.highlight) {
        applyHighlightStyle(highlightEl, entry.highlightTone);
        highlightEl.textContent = entry.highlight;
        highlightEl.hidden = false;
    } else {
        highlightEl.hidden = true;
    }

    body.innerHTML = "";
    footer.innerHTML = "";

    const mediaItems = [];
    if (entry.media && entry.media.youtubeId)
        mediaItems.push({ type: "youtube", value: entry.media.youtubeId, thumb: `https://i.ytimg.com/vi/${entry.media.youtubeId}/mqdefault.jpg` });
    if (entry.media && entry.media.videoSrc)
        mediaItems.push({ type: "video", value: entry.media.videoSrc, thumb: entry.banner || entry.icon || "" });
    if (entry.media && entry.media.screenshots) {
        for (const shot of entry.media.screenshots)
            mediaItems.push({ type: "image", value: shot, thumb: shot });
    }

    if (mediaItems.length) {
        const stage = document.createElement("div");
        stage.className = "modal-media";
        renderMediaStage(stage, mediaItems[0]);
        body.appendChild(stage);

        if (mediaItems.length > 1) {
            const strip = document.createElement("div");
            strip.className = "media-thumbs";

            mediaItems.forEach((mediaItem, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = idx === 0 ? "media-thumb active" : "media-thumb";

                if (mediaItem.thumb) {
                    const thumbImg = document.createElement("img");
                    thumbImg.src = mediaItem.thumb;
                    thumbImg.alt = `Media item ${idx + 1}`;
                    btn.appendChild(thumbImg);
                }

                btn.addEventListener("click", () => {
                    for (const sibling of strip.children)
                        sibling.classList.remove("active");
                    btn.classList.add("active");
                    renderMediaStage(stage, mediaItem);
                });

                strip.appendChild(btn);
            });

            body.appendChild(strip);
        }
    }

    if (entry.overview) {
        const overview = document.createElement("p");
        overview.className = "modal-overview";
        overview.textContent = entry.overview;
        body.appendChild(overview);
    }

    if (entry.bullets && entry.bullets.length) {
        const list = document.createElement("ul");
        list.className = "modal-bullets";

        for (const bullet of entry.bullets) {
            const li = document.createElement("li");
            li.textContent = bullet;
            list.appendChild(li);
        }

        body.appendChild(list);
    }

    if (entry.tags && entry.tags.length) {
        const tags = document.createElement("div");
        tags.className = "modal-tags";

        for (const tag of entry.tags) {
            const span = document.createElement("span");
            span.className = "modal-tag";
            span.textContent = tag;
            tags.appendChild(span);
        }

        body.appendChild(tags);
    }

    for (const link of entry.links)
        footer.appendChild(createLinkButton(link, "mc-btn-md"));

    const doneBtn = document.createElement("button");
    doneBtn.className = "mc-btn mc-btn-md";
    doneBtn.type = "button";
    doneBtn.textContent = "Done";
    doneBtn.addEventListener("click", closeModal);
    footer.appendChild(doneBtn);

    backdrop.hidden = false;
    document.body.classList.add("modal-open");

    if (window.location.hash !== `#${id}`)
        history.replaceState(null, "", `#${id}`);
}

function closeModal() {
    activeModalId = null;
    const backdrop = document.getElementById("detail-modal");
    const body = document.getElementById("modal-body");

    backdrop.hidden = true;
    document.body.classList.remove("modal-open");
    body.innerHTML = "";

    if (entryRegistry.has(window.location.hash.slice(1)))
        history.replaceState(null, "", window.location.pathname + window.location.search);
}

function openFromHash() {
    const id = window.location.hash.slice(1);
    if (entryRegistry.has(id))
        openModal(id);
}

document.addEventListener("DOMContentLoaded", init);