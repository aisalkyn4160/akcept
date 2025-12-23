import Swiper from 'swiper';
import {Navigation, Pagination, Controller, EffectFade, Autoplay} from 'swiper/modules';

Swiper.use([Navigation, Pagination, Controller, EffectFade, Autoplay]);

import 'jquery-ui';
import "jquery-ui/ui/widgets/mouse";
import "jquery-ui/ui/widgets/slider";
import 'jquery-ui-touch-punch';

import "jquery-ui/themes/base/all.css";

import '@fancyapps/fancybox';
import '@fancyapps/fancybox/dist/jquery.fancybox.css';

$(function () {
    $(document).on('click', '.time-more, .header_top-time__text, .header_top-time__ico', function () {
        $('.header_top-time__content').toggleClass('active')
    })

    $(document).on('click', '.phone-more', function () {
        $('.header_top-phone__additional').toggleClass('active')
    })

    $(document).on('click', '.footer-phone__more', function () {
        $('.footer-phone__content').toggleClass('active')
    })

    const mainSlider = new Swiper('.main-slider__content', {
        speed: 400,
        loop: true,
        navigation: {
            nextEl: '.main-slider__next',
            prevEl: '.main-slider__perv',
        },
        pagination: {
            el: '.main-slider__pagination',
            type: 'fraction',
        },
    });

    const promotionSlider = new Swiper('.promotion-list', {
        slidesPerView: 2,
        spaceBetween: 40,
        speed: 400,
        loop: true,
        autoplay: {
            delay: 3000,
        },
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 1,
            },
            // when window width is >= 480px
            1200: {
                slidesPerView: 1,
            },
            // when window width is >= 640px
            1400: {
                slidesPerView: 2,
            }
        }
    });

    const brandsSlider = new Swiper('.brands-list', {
        slidesPerView: 7,
        spaceBetween: 22,
        grid: {
            rows: 2,
        },
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 2,
            },
            576: {
                slidesPerView: 4,
            },
            // when window width is >= 480px
            1200: {
                slidesPerView: 6,
            },
            // when window width is >= 640px
            1400: {
                slidesPerView: 7,
            }
        },
    });

    $('.header_middle-login__link').click(function () {
        $('.login-popup').fadeToggle();
    })
})

$(document).ready(function () {
    let page = 1; // текущая страница
    let perPage = 5; // количество блоков на странице
    let totalPages = Math.ceil($('.hit-item').length / perPage); // общее количество страниц
    let totalItems = $('.hit-item').length; // общее количество блоков
    let shownItems = perPage; // количество показанных блоков

    // показать только первые 10 блоков
    $('.hit-item').slice(0, perPage).show();

    // добавить обработчик события click на кнопку "Показать еще"
    $('.hit-list__more').click(function () {
        // проверить, не достигнут ли конец списка блоков
        if (page < totalPages) {
            // скрыть все блоки на текущей странице
            $('.hit-item').slice(page * perPage, (page + 1) * perPage).hide();
            // увеличить номер текущей страницы
            page++;
            // показать следующую страницу блоков
            $('.hit-item').slice(page * perPage - perPage, page * perPage).show();
            // обновить количество показанных блоков
            shownItems += perPage;
            // проверить, не нужно ли спрятать кнопку "Показать еще"
            if (shownItems >= totalItems) {
                $('.hit-list__more').hide();
            }
        }
    });
});

// $(function () {
//     $('main').css('padding-top', `${$('header').height()}px`)
//     $(window).resize(function () {
//         $('main').css('padding-top', `${$('header').height()}px`)
//     })
// })

$(document).ready(function () {
    $('.mobile-menu__item').click(function (event) {
        if ($(this).hasClass('fake-current')) {
            $(".mobile-menu__item").removeClass('hide-current');
            $(".mobile-menu__item").removeClass('fake-current');
        } else {
            $(".mobile-menu__item").removeClass('fake-current');
            $(".mobile-menu__item").addClass('hide-current');
            $(this).addClass('fake-current');
            $(this).removeClass('hide-current');
        }
    });

    $('.catalog-menu__close, .modal-menu__close').click(function (event) {
        $(".mobile-menu__item").removeClass('hide-current');
        $(".mobile-menu__item").removeClass('fake-current');
    });
});

$(document).ready(function () {
    $('.menu-catalog, .catalog-menu__close').click(function (event) {
        $('.catalog-menu').toggleClass('show');
        $('.modal-menu').removeClass('show');
        if ($('.catalog-menu').hasClass('show')) {
            $('html').addClass('lock')
        } else {
            $('html').removeClass('lock')
        }
    });
    $('.menu-list, .modal-menu__close').click(function (event) {
        $('.modal-menu').toggleClass('show');
        $('.catalog-menu').removeClass('show');
        if ($('.modal-menu').hasClass('show')) {
            $('html').addClass('lock')
        } else {
            $('html').removeClass('lock')
        }
    });
});

$(function () {
    $('.header-burger, .burger-menu__close').click(function (event) {
        $('.header-burger, .burger-menu').toggleClass('active');
        $('html').toggleClass('lock')
    });
    $('.burger-menu__shadow').click(function (event) {
        $('.burger-menu').removeClass('active');
        $('html').removeClass('lock');
        $('.header-burger').removeClass('active');
    });
})

$(function () {
    $('.sub-menu__arrow').click(function () {
        $(this).toggleClass('active')
        $(this).siblings('.sub-menu').slideToggle();
    })
})

$(function () {
    $('.header-search__item').click(function () {
        $('.header-search__popup').fadeToggle();
    })
})

$(function () {
    const productSliderMain = new Swiper('.product-slider_main', {
        speed: 400,
        spaceBetween: 15,
        loop: true,
        loopedSlides: 4,
        // navigation: {
        //     nextEl: '.main-slider__next',
        //     prevEl: '.main-slider__perv',
        // },
    });

    const productSliderNav = new Swiper('.product-slider_navigate', {
        slidesPerView: 4,
        spaceBetween: 24,
        speed: 400,
        touchRatio: 0.2,
        slideToClickedSlide: true,
        loop: true,
        loopedSlides: 4,
        navigation: {
            nextEl: '.product-next',
            prevEl: '.product-prev',
        },
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 3,
            },
            576: {
                slidesPerView: 4,
            }
        }
    });

    productSliderMain.controller.control = productSliderNav;
    productSliderNav.controller.control = productSliderMain;
})

$(function () {
    const similarSlider = new Swiper('.product-similar__slider', {
        slidesPerView: 5,
        spaceBetween: 14,
        speed: 400,
        loop: true,
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 1,
            },
            576: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            // when window width is >= 480px
            1200: {
                slidesPerView: 4,
            },
            // when window width is >= 640px
            1400: {
                slidesPerView: 5,
            }
        }
    });

    const watchedSlider = new Swiper('.product-watched__slider', {
        slidesPerView: 5,
        spaceBetween: 14,
        speed: 400,
        loop: true,
        breakpoints: {
            // when window width is >= 320px
            320: {
                slidesPerView: 1,
            },
            576: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            // when window width is >= 480px
            1200: {
                slidesPerView: 4,
            },
            // when window width is >= 640px
            1400: {
                slidesPerView: 5,
            }
        }
    });
})

$(function () {
    $('.product-tabs__item:first-child').addClass('active')
    $('.product-description').addClass('active')
    $('.product-tabs__item').click(function () {
        $('.product-tabs__item').removeClass('active');
        $('.product-tabs__content').removeClass('active');
        $(this).addClass('active');
        $(`.product-tabs__content[data-tab="${this.dataset.tab}"]`).addClass('active');
    });
})




$(function () {
    // Открываем первый элемент по умолчанию
    $('.valid-insurance__item-ttl').first().addClass('active');
    $('.valid-insurance__item-content').first().slideDown();

    $('.valid-insurance__item-ttl').click(function () {
        // Если текущий элемент уже активен - закрываем его
        if ($(this).hasClass('active')) {
            $(this).removeClass('active');
            $(this).siblings('.valid-insurance__item-content').slideUp();
        } else {
            // Закрываем все остальные элементы
            $('.valid-insurance__item-ttl').removeClass('active');
            $('.valid-insurance__item-content').slideUp();

            // Открываем текущий элемент
            $(this).addClass('active');
            $(this).siblings('.valid-insurance__item-content').slideDown();
        }
    });
});


// Функция для маскировки номера карты
function maskCardNumber(element) {
    const cardNumber = element.textContent.trim();

    // Оставляем только последние 4 цифры
    const maskedNumber = '**** **** **** ' + cardNumber.slice(-4);

    // Обновляем содержимое элемента
    element.textContent = maskedNumber;
}

// Находим все элементы с номером карты
const cardElements = document.querySelectorAll('.insurance-card__number');
cardElements.forEach(maskCardNumber);



// Сохраняем данные при переходе на следующую страницу
document.addEventListener('DOMContentLoaded', function() {
    // Элементы
    const yearlyCostElement = document.getElementById('yearlyCost');
    const coverageRadios = document.querySelectorAll('input[name="coverage"]');
    const continueBtn = document.getElementById('continueBtn');
    const continueBtnFixed = document.getElementById('continueBtnFixed');

    // Функция обновления стоимости
    function updateYearlyCost() {
        const selectedRadio = document.querySelector('input[name="coverage"]:checked');

        if (selectedRadio && yearlyCostElement) {
            const cost = selectedRadio.dataset.cost;
            const formattedCost = parseInt(cost).toLocaleString('ru-RU');
            yearlyCostElement.textContent = formattedCost + ' руб.';
        }
    }

    // Добавляем обработчики на радиокнопки
    coverageRadios.forEach(radio => {
        radio.addEventListener('change', updateYearlyCost);
    });

    // Инициализируем начальное значение
    updateYearlyCost();

    // Общая функция обработки продолжения
    function handleContinue() {
        const selectedCard = document.querySelector('input[name="cardToInsure"]:checked');
        const selectedCoverage = document.querySelector('input[name="coverage"]:checked');

        // Проверяем, что всё выбрано
        if (!selectedCard) {
            alert('Пожалуйста, выберите карту для страхования');
            return;
        }

        if (!selectedCoverage) {
            alert('Пожалуйста, выберите сумму покрытия');
            return;
        }

        // Получаем значения
        const cardValue = selectedCard.value;
        const coverageValue = selectedCoverage.value;
        const costValue = selectedCoverage.dataset.cost;


        // Сохраняем в localStorage
        localStorage.setItem('insurance_card', cardValue);
        localStorage.setItem('insurance_coverage', coverageValue);
        localStorage.setItem('insurance_cost', costValue);

        // Переходим на страницу подтверждения
        window.location.href = '/page/podtverzhdenie-operacii';
    }

    // Обработчики для обеих кнопок
    if (continueBtn) {
        continueBtn.addEventListener('click', handleContinue);
    }

    if (continueBtnFixed) {
        continueBtnFixed.addEventListener('click', handleContinue);
    }

    // Логика скрытия фиксированной кнопки при скролле
    const fixedButton = document.getElementById('continueBtnFixed');

    if (fixedButton) {
        window.addEventListener('scroll', function() {
            const mainButton = document.getElementById('continueBtn');

            if (!mainButton) return;

            // Получаем позицию основной кнопки
            const mainButtonRect = mainButton.getBoundingClientRect();

            // Если основная кнопка видна (близко к нижней части экрана), скрываем фиксированную
            if (mainButtonRect.bottom < window.innerHeight ) {
                fixedButton.parentNode.style.display = 'none';
            } else {
                fixedButton.parentNode.style.display = 'flex';
            }
        });

        // Инициализируем состояние при загрузке
        window.dispatchEvent(new Event('scroll'));
    }
});

// Загружаем данные из localStorage
document.addEventListener('DOMContentLoaded', function() {

    // Загружаем данные из localStorage
    const card = localStorage.getItem('insurance_card') || '1234';
    const coverage = localStorage.getItem('insurance_coverage') || '250000';
    const cost = localStorage.getItem('insurance_cost') || '50000';

    console.log('Данные из localStorage:', {card, coverage, cost});

    // Обновляем сводку
    document.getElementById('summaryCard').textContent = '**** ' + card;
    document.getElementById('summaryCoverage').textContent =
        parseInt(coverage).toLocaleString('ru-RU') + ' ₽';
    document.getElementById('summaryCost').textContent =
        parseInt(cost).toLocaleString('ru-RU') + ' ₽/год';

    // Заполняем данные для сообщения об успехе
    document.getElementById('policyCardSuccess').textContent = '**** ' + card;
    document.getElementById('policyCoverageSuccess').textContent =
        parseInt(coverage).toLocaleString('ru-RU') + ' ₽';
    document.getElementById('policyCostSuccess').textContent =
        parseInt(cost).toLocaleString('ru-RU') + ' ₽/год';

    // Рассчитываем дату окончания
    const today = new Date();
    const expiryDate = new Date(today);
    expiryDate.setFullYear(today.getFullYear() + 1);
    const formattedDate = expiryDate.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
    document.getElementById('policyExpirySuccess').textContent = formattedDate;

    // Элементы
    const agreeCheckbox = document.getElementById('agreeTerms');
    const confirmBtn = document.getElementById('confirmBtn');
    const confirmationBody = document.querySelector('.confirmation-body');
    const agreeCheckbox2 = document.getElementById('agreeTerms2');
    const verifyBtn = document.getElementById('verifyBtn');



    // Кнопка изначально disabled
    confirmBtn.disabled = true;

    // Активируем кнопку при нажатии на чекбокс
    if (agreeCheckbox) {
        agreeCheckbox.addEventListener('change', function() {
            confirmBtn.disabled = !agreeCheckbox.checked;
            confirmBtn.disabled = !this.checked;
        });
    }

    verifyBtn.disabled = false;

    if (agreeCheckbox2) {
        agreeCheckbox2.addEventListener('change', function() {
            verifyBtn.disabled = !this.checked;
        });
    }
    // Обработка подтверждения
    confirmBtn.addEventListener('click', function(e) {
        e.preventDefault();

        const selectedCard = document.querySelector('input[name="paymentCard"]:checked');
        if (!selectedCard) {
            alert('Выберите карту для оплаты');
            return;
        }

        const phone = selectedCard.dataset.phone;
        console.log('Выбрана карта с телефоном:', phone);

        // // Скрываем блок с картами
        if (confirmationBody) {
            confirmationBody.style.display = 'none';
        }

        // Показываем поле для SMS
        document.getElementById('smsSection').style.display = 'block';

        // Запускаем таймер
        startTimer();
    });

    // Обработка SMS кода
    document.getElementById('verifyBtn').addEventListener('click', verifyCode);

    // Автоподтверждение при вводе 6 цифр
    document.getElementById('smsCode').addEventListener('input', function() {
        console.log('Введен код:', this.value);
        if (this.value.length === 6) {
            console.log('Автоподтверждение...');
            verifyCode();
        }
    });

    // Кнопка скачивания в сообщении об успехе
    document.getElementById('downloadBtnSuccess').addEventListener('click', downloadPolicy);

    // Для демо: предустановленный код
    let demoCode = '123456';
    let timerInterval;
    let timeLeft = 90;

    function startTimer() {
        clearInterval(timerInterval);
        timeLeft = 90;
        updateTimer();

        timerInterval = setInterval(function() {
            timeLeft--;
            updateTimer();

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                const timerElement = document.getElementById('timer');
                if (timerElement) {
                    timerElement.innerHTML =
                        '<a href="#" id="resendLink">Выслать код повторно</a>';

                    document.getElementById('resendLink')?.addEventListener('click', function(e) {
                        e.preventDefault();
                        startTimer();
                        alert('Код отправлен повторно! Для демо используйте: 123456');
                    });
                }
            }
        }, 1000);
    }

    function updateTimer() {
        const timerElement = document.getElementById('timer');
        if (timerElement) {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            timerElement.textContent =
                `Выслать код повторно через ${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
    }

    function verifyCode() {
        const smsCodeInput = document.getElementById('smsCode');
        const enteredCode = smsCodeInput ? smsCodeInput.value : '';

        // находим элемент для ошибок
        let errorElement = document.getElementById('smsCodeError');


        if (enteredCode === demoCode) {

            // Скрываем ошибку если она была
            errorElement.style.display = 'none';

            // Генерируем номер полиса
            const policyNumber = 'POL-' + Math.random().toString(36).substr(2, 9).toUpperCase();
            document.getElementById('policyNumberSuccess').textContent = policyNumber;

            // Показываем сообщение об успехе, скрываем форму
            document.getElementById('confirmationForm').style.display = 'none';
            document.getElementById('successMessage').style.display = 'block';

            // Прокручиваем к верху сообщения
            document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth' });


        } else if(enteredCode === ''){
            errorElement.textContent = 'Пожалуйста, заполните это поле... Для демо используйте код: 123456';
            errorElement.style.display = 'block';
        } else {
            // Показываем ошибку
            errorElement.textContent = 'Неверный код. Для демо используйте код: 123456';
            errorElement.style.display = 'block';

            if (smsCodeInput) {
                smsCodeInput.value = '';
                smsCodeInput.focus();

                // Добавляем красную рамку для поля ввода
                smsCodeInput.style.borderColor = 'red';

                // Убираем красную рамку при новом вводе
                smsCodeInput.addEventListener('input', function() {
                    this.style.borderColor = '';
                    errorElement.style.display = 'none';
                }, { once: true });
            }
        }
    }

    function downloadPolicy() {
        const policyNumber = document.getElementById('policyNumberSuccess').textContent;
        const card = document.getElementById('policyCardSuccess').textContent;
        const coverage = document.getElementById('policyCoverageSuccess').textContent;
        const cost = document.getElementById('policyCostSuccess').textContent;
        const expiry = document.getElementById('policyExpirySuccess').textContent;

        console.log('Скачивание полиса:', policyNumber);

        // Создаем текст полиса
        const policyData = `
СТРАХОВОЙ ПОЛИС №${policyNumber}

Данные страхователя:
Карта: ${card}
Сумма покрытия: ${coverage}
Стоимость страховки: ${cost}
Срок действия: до ${expiry}

Условия страхования:
1. Защита от несанкционированных списаний с карты
2. Кража наличных денежных средств, полученных по карте
3. Защита действует 24 часа в сутки
4. Срок страхования: 1 год

Страховые случаи:
- Несанкционированное списание в результате насилия или угроз
- Подделка подписи владельца карты
- Фишинг или скимминг
- Телефонное мошенничество

Выплаты:
В размере суммы незаконно списанных или похищенных денежных средств
в пределах страховой суммы.

Банк: АО "Банк Акцепт"
Страховщик: АО "Страхование"

Дата оформления: ${new Date().toLocaleDateString('ru-RU')}
                `;

        // Создаем файл для скачивания
        const blob = new Blob([policyData], { type: 'text/plain;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `страховой_полис_${policyNumber}.txt`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        // Показываем сообщение
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert alert-success alert-dismissible fade show mt-3';
        alertDiv.innerHTML = `
            <i class="bi bi-download me-2"></i>
            Полис успешно скачан!
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        const successBody = document.querySelector('#successMessage .card-body');
        if (successBody) {
            successBody.insertBefore(alertDiv, successBody.lastElementChild);
        }
    }
});


$(function () {
    $('.show-more').click(function () {
        $(this).toggleClass('active');
        $(this).siblings('.insurance-risks__details, .insurance-payments__details').slideToggle();

        if ($(this).hasClass('active')) {
            $(this).find('.show-more__text').text($(this).data('text-hide') || 'Скрыть');
        } else {
            $(this).find('.show-more__text').text($(this).data('text-show') || 'Подробнее');
        }
    });
});
