document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('character-grid');
    const overlay = document.getElementById('detail-overlay');
    const closeBtn = document.getElementById('close-detail');
    const detailContent = document.getElementById('detail-content');
    const overviewText = document.getElementById('anime-overview');
    const themeList = document.getElementById('theme-list');

    // Populate Overview and Themes
    if (ANIME_DATA) {
        overviewText.textContent = ANIME_DATA.overview;
        ANIME_DATA.themes.forEach(theme => {
            const li = document.createElement('li');
            li.textContent = theme;
            themeList.appendChild(li);
        });

        // Populate Character Grid
        renderCharacters(ANIME_DATA.characters);
    }

    function renderCharacters(characters) {
        grid.innerHTML = '';
        characters.forEach(char => {
            const card = document.createElement('div');
            card.className = 'card fade-in';
            
            // Resolve primary image
            const mainImg = (char.images && char.images.length > 0) 
                ? `Character_Images/${char.imageFolder}/${char.images[0]}`
                : 'https://via.placeholder.com/300x400?text=No+Image';

            card.innerHTML = `
                <div class="card-img-container">
                    <img src="${mainImg}" alt="${char.name}" class="card-img" loading="lazy">
                </div>
                <h3>${char.name}</h3>
                <p class="jp-name">${char.jpName}</p>
                <p class="role-short">${char.role}</p>
            `;

            card.addEventListener('click', () => openDetail(char));
            grid.appendChild(card);
        });
    }

    function openDetail(char) {
        const mainImg = (char.images && char.images.length > 0) 
            ? `Character_Images/${char.imageFolder}/${char.images[0]}`
            : 'https://via.placeholder.com/300x400?text=No+Image';

        // Generate images gallery HTML
        let galleryHtml = '';
        if (char.images && char.images.length > 1) {
            galleryHtml = `
                <div class="detail-section">
                    <h4>Gallery</h4>
                    <div class="gallery-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 12px;">
                        ${char.images.map(img => `
                            <img src="Character_Images/${char.imageFolder}/${img}" 
                                 style="width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 8px; cursor: zoom-in;" 
                                 onclick="window.open(this.src, '_blank')">
                        `).join('')}
                    </div>
                </div>
            `;
        }

        detailContent.innerHTML = `
            <div class="detail-header">
                <img src="${mainImg}" alt="${char.name}" class="detail-img">
                <div class="detail-info">
                    <h2>${char.name}</h2>
                    <p class="jp">${char.jpName}</p>
                    <div class="role-badge" style="display:inline-block; padding: 4px 12px; background: #eef2ff; color: #4f46e5; border-radius: 4px; font-weight: 600; font-size: 0.85rem; margin-bottom: 16px;">
                        ${char.role.split(';')[0]}
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.95rem;">${char.role}</p>
                </div>
            </div>

            <div class="detail-section">
                <h4>Appearance</h4>
                <p>${char.appearance}</p>
            </div>

            <div class="detail-section">
                <h4>Personality</h4>
                <p>${char.personality}</p>
            </div>

            <div class="detail-section">
                <h4>Background</h4>
                <p>${char.background}</p>
            </div>

            <div class="detail-section">
                <h4>Relationships</h4>
                <ul style="list-style: none; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px;">
                    ${char.relationships.map(rel => `
                        <li style="padding: 16px; background: #f8fafc; border-left: 4px solid var(--primary-blue); border-radius: 4px;">
                            <strong style="color: var(--secondary-blue); display: block; margin-bottom: 4px;">${rel.name}</strong>
                            <span style="font-size: 0.9rem; color: var(--text-muted);">${rel.note}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>

            <div class="detail-section">
                <h4>Name Etymology</h4>
                <p>${char.etymology}</p>
            </div>

            <div class="detail-section">
                <h4>Trivia</h4>
                <ul style="padding-left: 20px;">
                    ${char.trivia.map(t => `<li style="margin-bottom: 8px;">${t}</li>`).join('')}
                </ul>
            </div>

            ${galleryHtml}

            <div class="detail-section" style="margin-top: 40px; border-top: 1px solid #eee; padding-top: 24px;">
                <a href="${char.searchUrl}" target="_blank" class="cta-button" style="padding: 12px 24px; font-size: 0.9rem;">View more on Google Images</a>
            </div>
        `;

        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Stop scrolling
    }

    closeBtn.addEventListener('click', () => {
        overlay.classList.add('hidden');
        document.body.style.overflow = 'auto'; // Restore scrolling
    });

    // Close on click outside
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });

    // Simple Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section').forEach(section => observer.observe(section));
});
