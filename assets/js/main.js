document.addEventListener("DOMContentLoaded", function() {

    /**
     * Завдання 1: Випадаюче меню на головній сторінці
     */
    const cultureNavToggle = document.getElementById('cultureNavToggle');
    if (cultureNavToggle) {
        cultureNavToggle.addEventListener('click', function(event) {
            event.preventDefault();
            document.getElementById('cultureDropdownMenu').classList.toggle('show');
        });

        window.addEventListener('click', function(event) {
            if (!event.target.matches('.dropbtn')) {
                let dropdowns = document.getElementsByClassName("dropdown-content");
                for (let i = 0; i < dropdowns.length; i++) {
                    let openDropdown = dropdowns[i];
                    if (openDropdown.classList.contains('show')) {
                        openDropdown.classList.remove('show');
                    }
                }
            }
        });
    }

    /**
     * Завдання 2: Пошук новин
     * */
    const searchInput = document.getElementById('newsSearch');
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const filter = searchInput.value.toUpperCase();
            const articles = document.querySelectorAll('main article');

            articles.forEach(article => {
                const title = article.querySelector('h3');
                if (title) {
                    const textValue = title.textContent || title.innerText;
                    if (textValue.toUpperCase().indexOf(filter) > -1) {
                        article.style.display = "";
                    } else {
                        article.style.display = "none";
                    }
                }
            });
        });
    }

    /**
     * Завдання 3: Текст "Увага!"
     */
    const attentionSpan = document.getElementById('attention-span');
    if (attentionSpan) {
        const X_HIDDEN_MS = 5000;
        const Y_VISIBLE_MS = 3000;

        function toggleAttention() {
            attentionSpan.style.opacity = '1';
            attentionSpan.textContent = " Увага!";
            setTimeout(() => {
                attentionSpan.style.opacity = '0';
                attentionSpan.textContent = "";
            }, Y_VISIBLE_MS);
        }

        toggleAttention();

        setInterval(toggleAttention, X_HIDDEN_MS + Y_VISIBLE_MS);
    }

    /**
     * Завдання 4: Підказка (Tooltip)
     */
    const tooltipContainer = document.querySelector('.tooltip-container');
    if (tooltipContainer) {
        // Додаємо клас при наведенні миші
        tooltipContainer.addEventListener('mouseenter', function() {
            this.classList.add('js-hover');
        });

        // Прибираємо
        tooltipContainer.addEventListener('mouseleave', function() {
            this.classList.remove('js-hover');
        });
    }


    /**
     * Завдання 5: Адаптивне меню
     */
    function handleResponsiveLayout() {
        const width = window.innerWidth;

        // Логіка для < 768px (вертикальне меню + відступ)
        if (width <= 768) {
            document.body.classList.add('layout-sidebar');
        } else {
            document.body.classList.remove('layout-sidebar');
        }

        // Логіка для < 480px (меню стає статичним)
        if (width <= 480) {
            document.body.classList.add('layout-mobile');
        } else {
            document.body.classList.remove('layout-mobile');
        }
    }

    // Викликаємо функцію при завантаженні сторінки
    handleResponsiveLayout();
    // і при кожній зміні розміру вікна
    window.addEventListener('resize', handleResponsiveLayout);
});