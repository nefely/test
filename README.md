#TEST Pavlo Svystun

тут брав іконки
https://www.figma.com/design/wgVyfyHzn2sOXIVmjYmYT3/Material-Design-Icons--Community-?node-id=6-16042&t=dQlacXTY13esaXn9-0

тут брав картинки
https://www.figma.com/design/z1nNjUdNroXFpbgdwbAAF6/iPhone-17-Pro--Community-?node-id=3002-2&t=F1SGkLd2jor9A2bt-0
наче непогані . бібліотек не підключав для іконок бо заборонено в тз



ще нотатки , було написано не використовувати бібліотеки сторонні , але робота б пішла швидше з tailwind i jquery




там коричневий колір є в макеті . можете розкоментувати , але я вирішив зробити оранджевим під айфон , думаю так воно краще буде конвертити 




паро слів про переклад , і як я в себе вирішим задачу з мультимівністю щоб не плодити купу лендів під кожну мову 
приклад: <h2 class="hero__title" data-i18n="hero_title">Виграй новий iPhone 17 Pro вже сьогодні!</h2>
і використав б такий скріпт для мов , щоб не плодити купу html файлів під кожну мову
<script type="text/javascript">
    const TRANSLATIONS = {
        uk: { hero_title: "Виграй новий iPhone 17 Pro вже сьогодні!" },
        en: { hero_title: "Win the new iPhone 17 Pro today!" },
        es: { hero_title: "¡Gana el nuevo iPhone 17 Pro hoy mismo!" },
        de: { hero_title: "Gewinne noch heute das neue iPhone 17 Pro!" },
        fr: { hero_title: "Gagnez le nouvel iPhone 17 Pro dès aujourd'hui !" },
        pt: { hero_title: "Ganhe o novo iPhone 17 Pro hoje mesmo!" },
        it: { hero_title: "Vinci il nuovo iPhone 17 Pro oggi stesso!" },
        zh: { hero_title: "今天就赢取全新 iPhone 17 Pro！" },
        tr: { hero_title: "Yeni iPhone 17 Pro'yu bugün kazan!" },
        ko: { hero_title: "오늘 바로 새 iPhone 17 Pro를 받아 가세요!" },
        nl: { hero_title: "Win vandaag nog de nieuwe iPhone 17 Pro!" },
        fi: { hero_title: "Voita uusi iPhone 17 Pro jo tänään!" },
        da: { hero_title: "Vind den nye iPhone 17 Pro allerede i dag!" },
        no: { hero_title: "Vinn nye iPhone 17 Pro allerede i dag!" },
        hi: { hero_title: "आज ही नया iPhone 17 Pro जीतें!" },
        sv: { hero_title: "Vinn nya iPhone 17 Pro redan idag!" },
        vi: { hero_title: "Giành ngay iPhone 17 Pro mới hôm nay!" },
        id: { hero_title: "Menangkan iPhone 17 Pro terbaru hari ini!" },
        ar: { hero_title: "اربح هاتف iPhone 17 Pro الجديد اليوم!" },
        pl: { hero_title: "Wygraj nowego iPhone'a 17 Pro już dziś!" },
    };

    const RTL_LANGS = ["ar"];

    function getLang() {
        const params = new URLSearchParams(window.location.search);
        const paramLang = params.get("lang");
        if (paramLang && TRANSLATIONS[paramLang]) return paramLang;

        const browserLang = (navigator.language || "").slice(0, 2).toLowerCase();
        if (TRANSLATIONS[browserLang]) return browserLang;

        return "en";
    }

    function applyTranslations() {
        const lang = getLang();
        const t = TRANSLATIONS[lang];
        document.documentElement.lang = lang;
        document.documentElement.dir = RTL_LANGS.includes(lang) ? "rtl" : "ltr";

        document.querySelectorAll("[data-i18n]").forEach(function(el) {
            const key = el.getAttribute("data-i18n");
            if (t[key]) el.innerHTML = t[key];
        });
    }

    document.addEventListener("DOMContentLoaded", applyTranslations);
</script>



картинки давав svg або webp ( гугл аналітика любить webp та і він класний ну а з svg все зрозуміло - це царь всіх розширень , міняйй картинку як хочеш , вставляй новий код і т д) 



можна би було доробити меню пошук якийсь і сторінку кабінету , але думаю для тестового цього не потрібно 

стосовно куди відправляється форма і куди редіректити користувача , було б доцільніше напевно зробити не блок помилка попробувати знову і блок - успішно відправлено окремими сторінками , але думаю тут в цьому немає сенсу бо і так в нас буде якась трек лінка до неї будуть сабами конкатинуватися параметри з форми і відбуватися редирект , тому не  робив цього 