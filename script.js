document.addEventListener('DOMContentLoaded', function () {
    console.log('Учебник по Particles.js загружен!');

    // ===== ГЛОБАЛЬНАЯ ПЕРЕМЕННАЯ ДЛЯ ОТСЛЕЖИВАНИЯ ТЕКУЩЕГО ПРИМЕРА =====
    let currentExampleType = null;

    // ===== ФУНКЦИЯ ДЛЯ ПРЕОБРАЗОВАНИЯ JS-ОБЪЕКТА В JSON =====
    function jsObjectToValidJson(obj) {
        // Рекурсивно преобразуем объект в валидный JSON
        return JSON.stringify(obj, null, 2);
    }

    // ===== ФУНКЦИЯ ДЛЯ ПРЕОБРАЗОВАНИЯ JS-КОДА В JSON =====
    function parseJsObjectToJson(jsCode) {
        try {
            // Сначала пытаемся распарсить как чистый JSON
            return JSON.parse(jsCode);
        } catch (jsonError) {
            try {
                // Если не получается, пробуем преобразовать JS-объект в JSON
                // Убираем комментарии
                let cleanedCode = jsCode.replace(/\/\/.*$/gm, '');
                // Убираем лидирующие/завершающие пробелы
                cleanedCode = cleanedCode.trim();

                // Пробуем обернуть в скобки и выполнить как JS
                const wrappedCode = `(${cleanedCode})`;
                const result = new Function(`return ${wrappedCode}`)();

                // Если результат - объект, конвертируем его в JSON
                if (result && typeof result === 'object') {
                    return result;
                } else {
                    throw new Error('Результат не является объектом');
                }
            } catch (jsError) {
                console.error('Ошибка преобразования JS в JSON:', jsError);
                throw new Error('Не удалось преобразовать код. Убедитесь, что это валидный объект JavaScript.');
            }
        }
    }

    // ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');

    // Проверяем сохраненную тему в localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Обновляем иконку в зависимости от темы
    updateThemeIcon(savedTheme);

    // Обработчик переключения темы
    themeToggle.addEventListener('click', function () {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        // Анимация переключения
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);

        // Перезапускаем particles с новыми цветами
        initAllParticles();
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fas fa-sun';
            themeIcon.style.color = '#FFD700';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeIcon.style.color = '';
        }
    }

    // ===== АКТИВНЫЙ ПУНКТ НАВИГАЦИИ =====
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Функция для обновления активной ссылки
    function updateActiveLink() {
        let currentSection = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Слушаем событие прокрутки
    window.addEventListener('scroll', updateActiveLink);

    // ===== ГОТОВЫЕ ОБЪЕКТЫ КОНФИГУРАЦИЙ =====
    const exampleConfigs = {
        stars: {
            particles: {
                number: { value: 100, density: { enable: true, value_area: 800 } },
                color: { value: "#ffffff" },
                shape: { type: "circle" },
                opacity: {
                    value: 0.7,
                    random: true,
                    anim: { enable: true, speed: 1, opacity_min: 0.1 }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: { enable: true, speed: 2, size_min: 0.1 }
                },
                line_linked: { enable: false },
                move: {
                    enable: true,
                    speed: 1,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "bubble" },
                    onclick: { enable: true, mode: "repulse" }
                },
                modes: {
                    bubble: { distance: 125, size: 0, duration: 2, opacity: 0 },
                    repulse: { distance: 200, duration: 0.4 }
                }
            }
        },

        network: {
            particles: {
                number: { value: 60, density: { enable: true, value_area: 800 } },
                color: { value: "#3b82f6" },
                shape: { type: "circle" },
                opacity: { value: 0.5 },
                size: { value: 2 },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: "#3b82f6",
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 3,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "grab" },
                    onclick: { enable: true, mode: "push" }
                },
                modes: {
                    grab: { distance: 100, line_linked: { opacity: 1 } },
                    push: { particles_nb: 4 }
                }
            }
        },

        fire: {
            particles: {
                number: { value: 120, density: { enable: true, value_area: 800 } },
                color: { value: ["#ff0000", "#ff8800", "#ffcc00"] },
                shape: { type: "circle" },
                opacity: { value: 0.8, random: true },
                size: { value: 4, random: true },
                line_linked: { enable: false },
                move: {
                    enable: true,
                    speed: 8,
                    direction: "top",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    attract: { enable: false }
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                },
                modes: {
                    repulse: { distance: 50, duration: 0.4 },
                    push: { particles_nb: 6 }
                }
            }
        },

        snow: {
            particles: {
                number: { value: 150, density: { enable: true, value_area: 800 } },
                color: { value: "#ffffff" },
                shape: { type: "circle" },
                opacity: { value: 0.7, random: true },
                size: { value: 3, random: true },
                line_linked: { enable: false },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "bottom",
                    random: true,
                    straight: false,
                    out_mode: "out",
                    bounce: false,
                    gravity: { enable: true, acceleration: 0.2 }
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "bubble" },
                    onclick: { enable: true, mode: "remove" }
                },
                modes: {
                    bubble: { size: 10, distance: 100, duration: 2, opacity: 0.8 },
                    remove: { particles_nb: 10 }
                }
            }
        }
    };

    // ===== КОНФИГУРАЦИЯ ПО УМОЛЧАНИЮ ДЛЯ РЕДАКТОРА =====
    const defaultEditorConfig = {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: "#2563eb"
            },
            shape: {
                type: "circle"
            },
            opacity: {
                value: 0.5,
                random: true
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#2563eb",
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 6,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: true,
                    mode: "repulse"
                },
                onclick: {
                    enable: true,
                    mode: "push"
                }
            },
            modes: {
                repulse: {
                    distance: 100,
                    duration: 0.4
                }
            }
        }
    };

    // ===== ТЕКСТЫ ДЛЯ ОТОБРАЖЕНИЯ В МОДАЛЬНОМ ОКНЕ =====
    const exampleCodes = {
        stars: `// Звездное небо
particlesJS('element-id', {
  particles: {
    number: { value: 100, density: { enable: true, value_area: 800 } },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { 
      value: 0.7,
      random: true,
      anim: { enable: true, speed: 1, opacity_min: 0.1 }
    },
    size: { 
      value: 3,
      random: true,
      anim: { enable: true, speed: 2, size_min: 0.1 }
    },
    line_linked: { enable: false },
    move: {
      enable: true,
      speed: 1,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "bubble" },
      onclick: { enable: true, mode: "repulse" }
    },
    modes: {
      bubble: { distance: 125, size: 0, duration: 2, opacity: 0 },
      repulse: { distance: 200, duration: 0.4 }
    }
  }
});`,

        network: `// Сетка связей
particlesJS('element-id', {
  particles: {
    number: { value: 60, density: { enable: true, value_area: 800 } },
    color: { value: "#3b82f6" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 2 },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#3b82f6",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 3,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" }
    },
    modes: {
      grab: { distance: 100, line_linked: { opacity: 1 } },
      push: { particles_nb: 4 }
    }
  }
});`,

        fire: `// Огненный взрыв
particlesJS('element-id', {
  particles: {
    number: { value: 120, density: { enable: true, value_area: 800 } },
    color: { value: ["#ff0000", "#ff8800", "#ffcc00"] },
    shape: { type: "circle" },
    opacity: { value: 0.8, random: true },
    size: { value: 4, random: true },
    line_linked: { enable: false },
    move: {
      enable: true,
      speed: 8,
      direction: "top",
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false,
      attract: { enable: false }
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" }
    },
    modes: {
      repulse: { distance: 50, duration: 0.4 },
      push: { particles_nb: 6 }
    }
  }
});`,

        snow: `// Снегопад
particlesJS('element-id', {
  particles: {
    number: { value: 150, density: { enable: true, value_area: 800 } },
    color: { value: "#ffffff" },
    shape: { type: "circle" },
    opacity: { value: 0.7, random: true },
    size: { value: 3, random: true },
    line_linked: { enable: false },
    move: {
      enable: true,
      speed: 2,
      direction: "bottom",
      random: true,
      straight: false,
      out_mode: "out",
      bounce: false,
      gravity: { enable: true, acceleration: 0.2 }
    }
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "bubble" },
      onclick: { enable: true, mode: "remove" }
    },
    modes: {
      bubble: { size: 10, distance: 100, duration: 2, opacity: 0.8 },
      remove: { particles_nb: 10 }
    }
  }
});`
    };

    // ===== ИНИЦИАЛИЗАЦИЯ ВСЕХ PARTICLES =====
    function initAllParticles() {
        // Основная демонстрация в герое
        particlesJS('hero-particles', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: getThemeColor() },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: getThemeColor(),
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 4,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out",
                    bounce: false
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                },
                modes: {
                    repulse: { distance: 100, duration: 0.4 }
                }
            }
        });

        // Демо для раздела конфигурации
        initConfigDemo();

        // Примеры
        initExample('example1', exampleConfigs.stars);
        initExample('example2', exampleConfigs.network);
        initExample('example3', exampleConfigs.fire);
        initExample('example4', exampleConfigs.snow);

        // Практическая демонстрация
        initPracticeDemo();
    }

    function getThemeColor() {
        return document.documentElement.getAttribute('data-theme') === 'dark' ? '#3b82f6' : '#2563eb';
    }

    function initConfigDemo() {
        const config = {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: getThemeColor() },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: getThemeColor(),
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 6,
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out"
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                },
                modes: {
                    repulse: { distance: 100, duration: 0.4 }
                }
            }
        };

        window.configDemoParticles = particlesJS('configDemo', config);
        updateDemoCode(config);
    }

    function initExample(id, config) {
        particlesJS(id, config);
    }

    function initPracticeDemo() {
        window.practiceParticles = particlesJS('practiceDemo', defaultEditorConfig);
    }

    // ===== УПРАВЛЕНИЕ ДЕМО КОНФИГУРАЦИИ =====
    const demoRandom = document.getElementById('demoRandom');
    const demoReset = document.getElementById('demoReset');
    const particlesSlider = document.getElementById('particlesSlider');
    const particlesValue = document.getElementById('particlesValue');
    const speedSlider = document.getElementById('speedSlider');
    const speedValue = document.getElementById('speedValue');
    const demoCode = document.getElementById('demoCode');

    if (particlesSlider && particlesValue) {
        particlesValue.textContent = particlesSlider.value;
        particlesSlider.addEventListener('input', function () {
            particlesValue.textContent = this.value;
            updateConfigDemo();
        });
    }

    if (speedSlider && speedValue) {
        speedValue.textContent = speedSlider.value;
        speedSlider.addEventListener('input', function () {
            speedValue.textContent = this.value;
            updateConfigDemo();
        });
    }

    if (demoRandom) {
        demoRandom.addEventListener('click', function () {
            // Генерация случайной конфигурации
            const randomColors = [
                '#2563eb', '#7c3aed', '#db2777',
                '#059669', '#d97706', '#3b82f6'
            ];
            const randomColor = randomColors[Math.floor(Math.random() * randomColors.length)];

            const randomConfig = {
                particles: {
                    number: {
                        value: Math.floor(Math.random() * 100) + 50,
                        density: { enable: true, value_area: 800 }
                    },
                    color: { value: randomColor },
                    shape: { type: "circle" },
                    opacity: {
                        value: Math.random() * 0.5 + 0.3,
                        random: Math.random() > 0.5
                    },
                    size: {
                        value: Math.floor(Math.random() * 5) + 1,
                        random: Math.random() > 0.5
                    },
                    line_linked: {
                        enable: Math.random() > 0.5,
                        distance: Math.floor(Math.random() * 200) + 100,
                        color: randomColor,
                        opacity: Math.random() * 0.5 + 0.2,
                        width: Math.random() * 2 + 0.5
                    },
                    move: {
                        enable: true,
                        speed: Math.floor(Math.random() * 10) + 2,
                        direction: "none",
                        random: Math.random() > 0.5,
                        straight: false,
                        out_mode: "out"
                    }
                },
                interactivity: {
                    events: {
                        onhover: {
                            enable: true,
                            mode: Math.random() > 0.5 ? "repulse" : "grab"
                        },
                        onclick: {
                            enable: true,
                            mode: Math.random() > 0.5 ? "push" : "bubble"
                        }
                    },
                    modes: {
                        repulse: { distance: Math.floor(Math.random() * 60) + 40 },
                        grab: { distance: Math.floor(Math.random() * 60) + 40 },
                        bubble: { distance: Math.floor(Math.random() * 80) + 40 }
                    }
                }
            };

            particlesJS('configDemo', randomConfig);
            updateDemoCode(randomConfig);
            showNotification('Случайная конфигурация применена!', 'success');
        });
    }

    if (demoReset) {
        demoReset.addEventListener('click', function () {
            initConfigDemo();
            particlesSlider.value = 80;
            particlesValue.textContent = '80';
            speedSlider.value = 6;
            speedValue.textContent = '6';
            showNotification('Конфигурация сброшена', 'success');
        });
    }

    function updateConfigDemo() {
        const config = {
            particles: {
                number: {
                    value: parseInt(particlesSlider.value),
                    density: { enable: true, value_area: 800 }
                },
                color: { value: getThemeColor() },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: getThemeColor(),
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: parseInt(speedSlider.value),
                    direction: "none",
                    random: false,
                    straight: false,
                    out_mode: "out"
                }
            },
            interactivity: {
                events: {
                    onhover: { enable: true, mode: "repulse" },
                    onclick: { enable: true, mode: "push" }
                },
                modes: {
                    repulse: { distance: 100, duration: 0.4 }
                }
            }
        };

        particlesJS('configDemo', config);
        updateDemoCode(config);
    }

    function updateDemoCode(config) {
        if (!demoCode) return;

        const configStr = JSON.stringify(config, null, 2)
            .replace(/"(\w+)":/g, '$1:')
            .replace(/"/g, '"');

        demoCode.textContent = `particlesJS('configDemo', ${configStr});`;
    }

    // ===== ПРИМЕРЫ =====
    const exampleButtons = document.querySelectorAll('.example-btn');
    const exampleCodeButtons = document.querySelectorAll('.example-code-btn');

    exampleButtons.forEach(button => {
        button.addEventListener('click', function () {
            const target = this.getAttribute('data-target');
            const exampleElement = document.getElementById(target);

            if (exampleElement) {
                // Добавляем класс анимации
                this.classList.add('active');
                setTimeout(() => {
                    this.classList.remove('active');
                }, 300);

                showNotification(`Пример "${this.closest('.example-content').querySelector('h3').textContent}" активирован`, 'success');
            }
        });
    });

    // ===== МОДАЛЬНОЕ ОКНО =====
    const modal = document.getElementById('codeModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCode = document.getElementById('modalCode');
    const modalClose = document.getElementById('modalClose');
    const copyCodeBtn = document.getElementById('copyCode');
    const tryCodeBtn = document.getElementById('tryCode');

    // Функция показа модального окна
    function showCodeModal(title, code) {
        if (!modal || !modalTitle || !modalCode) return;

        modalTitle.textContent = `Код: ${title}`;
        modalCode.textContent = code;

        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    // Закрытие модального окна
    if (modalClose) {
        modalClose.addEventListener('click', function () {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    }

    // Закрытие модального окна при клике вне его
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Кнопки для показа кода
    exampleCodeButtons.forEach(button => {
        button.addEventListener('click', function () {
            const codeType = this.getAttribute('data-code');
            const title = this.closest('.example-content').querySelector('h3').textContent;

            // Сохраняем тип текущего примера
            currentExampleType = codeType;

            // Добавляем активный класс для визуального выделения
            exampleCodeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            if (exampleCodes[codeType]) {
                showCodeModal(title, exampleCodes[codeType]);
            }
        });
    });

    // Копирование кода
    if (copyCodeBtn) {
        copyCodeBtn.addEventListener('click', function () {
            if (!modalCode) return;

            const codeToCopy = modalCode.textContent;
            navigator.clipboard.writeText(codeToCopy).then(() => {
                showNotification('Код скопирован в буфер обмена!', 'success');
            }).catch(err => {
                console.error('Ошибка копирования: ', err);
                showNotification('Не удалось скопировать код', 'error');
            });
        });
    }

    // Кнопка "Попробовать в редакторе" - ИСПРАВЛЕННАЯ ВЕРСИЯ
    if (tryCodeBtn) {
        tryCodeBtn.addEventListener('click', function () {
            if (!currentExampleType) {
                showNotification('Сначала выберите пример', 'warning');
                modal.classList.remove('show');
                document.body.style.overflow = 'auto';
                return;
            }

            const config = exampleConfigs[currentExampleType];
            const practiceCode = document.getElementById('practiceCode');

            if (config && practiceCode) {
                try {
                    // Преобразуем объект в JSON-строку с отступами
                    practiceCode.value = JSON.stringify(config, null, 2);

                    // Запускаем код
                    runPracticeCode();

                    // Прокручиваем к редактору
                    document.querySelector('.practice-section').scrollIntoView({
                        behavior: 'smooth'
                    });

                    showNotification(`Конфигурация "${currentExampleType}" загружена в редактор!`, 'success');
                } catch (error) {
                    console.error('Ошибка при загрузке конфигурации:', error);
                    showNotification('Ошибка при загрузке конфигурации', 'error');
                }
            }

            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });
    }

    // ===== ПРАКТИЧЕСКОЕ ЗАДАНИЕ =====
    const runPractice = document.getElementById('runPractice');
    const practiceCode = document.getElementById('practiceCode');

    // Устанавливаем начальное значение в редакторе
    if (practiceCode) {
        practiceCode.value = JSON.stringify(defaultEditorConfig, null, 2);
    }

    if (runPractice && practiceCode) {
        runPractice.addEventListener('click', runPracticeCode);
    }

    function runPracticeCode() {
        const code = practiceCode.value;

        try {
            // Используем новую функцию для преобразования JS-кода в JSON
            const config = parseJsObjectToJson(code);

            // Останавливаем предыдущие частицы
            if (window.practiceParticles && window.practiceParticles.pJS) {
                window.practiceParticles.pJS.fn.vendors.destroypJS();
            }

            // Запускаем новые частицы
            window.practiceParticles = particlesJS('practiceDemo', config);

            showNotification('Конфигурация применена успешно!', 'success');
        } catch (error) {
            showNotification('Ошибка в формате конфигурации. Проверьте синтаксис.', 'error');
            console.error('Parse Error:', error);
        }
    }

    // ===== УВЕДОМЛЕНИЯ =====
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');

    function showNotification(message, type = 'success') {
        if (!notification || !notificationText) return;

        notificationText.textContent = message;

        // Устанавливаем цвет в зависимости от типа
        if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #ef4444, #f97316)';
        } else if (type === 'warning') {
            notification.style.background = 'linear-gradient(135deg, #f59e0b, #fbbf24)';
        } else {
            notification.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
        }

        notification.classList.add('show');

        // Удаляем предыдущие таймеры
        if (window.notificationTimer) {
            clearTimeout(window.notificationTimer);
        }

        // Автоматическое скрытие через 3 секунды
        window.notificationTimer = setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    // Добавляем обработчик для закрытия уведомлений по клику
    if (notification) {
        notification.addEventListener('click', function () {
            this.classList.remove('show');
            if (window.notificationTimer) {
                clearTimeout(window.notificationTimer);
            }
        });
    }

    // ===== ПЛАВНАЯ ПРОКРУТКА =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#' || href === '#!') return;

            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();

                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ =====
    // Обновляем активную ссылку при загрузке
    updateActiveLink();

    // Инициализируем все particles
    initAllParticles();

    // Показываем приветственное сообщение
    setTimeout(() => {
        showNotification('Добро пожаловать в учебник по Particles.js! Наведите курсор на частицы для интерактивности.', 'success');
    }, 1000);

    // ===== ОБРАБОТЧИКИ СОБЫТИЙ КЛАВИАТУРЫ =====
    document.addEventListener('keydown', function (e) {
        // Закрытие модального окна по ESC
        if (e.key === 'Escape' && modal && modal.classList.contains('show')) {
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }

        // Переключение темы по Ctrl+T
        if (e.ctrlKey && e.key === 't') {
            e.preventDefault();
            themeToggle.click();
        }
    });

    // ===== ОБНОВЛЕНИЕ ПРИ ИЗМЕНЕНИИ РАЗМЕРА ОКНА =====
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            // Перезапускаем particles при изменении размера окна
            initAllParticles();
        }, 250);
    });
});
