document.addEventListener('DOMContentLoaded', async () => {
    const mainList = document.getElementById('main-list');
    const thumbnailList = document.getElementById('thumbnail-list');

    try {
        // slides.json ფაილის ჩატვირთვა
        const response = await fetch('slides.json');
        if (!response.ok) {
            throw new Error(`HTTP შეცდომა: ${response.status}`);
        }
        const slides = await response.json();

        // სლაიდების და თამბნეილების გენერირება DOM-ში
        slides.forEach((slide) => {
            // მთავარი სლაიდი
            const mainItem = document.createElement('li');
            mainItem.className = 'splide__slide';
            mainItem.innerHTML = `
                <div class="slide-card">
                    <img src="${slide.image}" alt="${slide.title}" loading="lazy">
                    <div class="slide-content">
                        <h2>${slide.title}</h2>
                        <p>${slide.description}</p>
                    </div>
                </div>
            `;
            mainList.appendChild(mainItem);

            // თამბნეილი
            const thumbItem = document.createElement('li');
            thumbItem.className = 'splide__slide';
            thumbItem.innerHTML = `<img src="${slide.image}" alt="${slide.title}">`;
            thumbnailList.appendChild(thumbItem);
        });

        // მთავარი სლაიდერის ინიციალიზაცია
        const main = new Splide('#main-slider', {
            type: 'fade',
            rewind: true,
            pagination: false,
            arrows: true,
            heightRatio: 0.5,
        });

        // თამბნეილების სლაიდერის ინიციალიზაცია
        const thumbnails = new Splide('#thumbnail-slider', {
            fixedWidth: 120,
            fixedHeight: 75,
            gap: 10,
            rewind: true,
            pagination: false,
            arrows: false,
            isNavigation: true,
            focus: 'center',
            breakpoints: {
                600: {
                    fixedWidth: 80,
                    fixedHeight: 55,
                },
            },
        });

        // სინქრონიზაცია და გაშვება
        main.sync(thumbnails);
        main.mount();
        thumbnails.mount();

    } catch (error) {
        console.error('მონაცემების ჩატვირთვა ვერ მოხერხდა:', error);
        mainList.innerHTML = `
            <li class="splide__slide" style="padding: 40px; text-align: center; color: #e63946;">
                სლაიდების ჩატვირთვა ვერ მოხერხდა. დარწმუნდით, რომ პროექტს უშვებთ ლოკალური სერვერით (მაგ. Live Server).
            </li>
        `;
    }
});