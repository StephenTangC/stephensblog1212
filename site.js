/* 独立文章页共用脚本：语言切换（中文 / English / Deutsch）
 * - 英文直接读取页面里写好的静态文字（搜索引擎看到的也是这份）
 * - 中文、德文由各文章页传入 initPostLang({ zh: {...}, de: {...} })
 * - 语言选择会存入 localStorage，和首页共用同一个 key（'lang'）
 */
const COMMON = {
    zh: {
        header_title: "欢迎来到我的个人空间",
        header_subtitle: "记录代码、游戏与独立开发日常",
        home_heading: "网页介绍",
        home_text1: "你好！欢迎来到我的个人独立博客。这里主要记录我的游戏开发历程、技术分享以及日常生活点滴。",
        home_text2: "你可以通过上方的导航栏查看我的项目作品、了解我的个人经历，或者与我取得联系。",
        about_desc: "你好啊，我叫斯蒂芬（Stephen），你也可以叫我糖，欢迎来到我的个人小天地！",
        about_text01: "我是一个拥有工程力学与计算机科学双学士学位的游戏宅男",
        about_text02: "作为一名热爱游戏也沉迷游戏的开发者，这里是我记录游戏开发日常、分享自己独立游戏项目的专属空间。",
        nav_home: '<img src="Image/Home.png" class="nav_avatar" alt="Home">主页',
        nav_blog: '<img src="Image/Blog.png" class="nav_avatar" alt="Blog">博客&日常',
        nav_projects: '<img src="Image/Projects.png" class="nav_avatar" alt="Projects">项目',
        nav_about: '<img src="Image/AboutMe.png" class="nav_avatar" alt="About">关于开发者',
        nav_contact: '<img src="Image/ContactMe.png" class="nav_avatar" alt="Contact">与我联系',
        blog_title01: "我的第一个网站正式登场!",
        blog_title02: "当独立开发遇上AI：一年磨一剑，还是一句话生成一个世界？",
        blog_title03: "宠爪历险记 - 一场2D寻找主人的冒险",
        blog_intro01: "独立游戏开发之旅才刚刚开始，敬请期待！",
        blog_intro02: "AI 做游戏到底能走到哪一步？",
        blog_intro03: "《宠爪历险记》（Adventures of Paw）是一款采用卡通美术风格的2D横版冒险解谜游戏。玩家将同时操控一只猫和一只狗，引导它们穿越各种场景与关卡，踏上寻找失踪主人的旅程。",
        project_genre: "游戏类别:",
        project_projectTitle01: "宠爪历险记(EA版)",
        project_projectText01: "原本只是普通的中午，但是主人查尔斯自前一天下午出门买东西就再也没回来了。他的两个小宠物，猫咪迪伦和小狗艾米开始找寻它们的主人...",
        project_projectGenre01: "单人,双主角,2D,冒险,解谜",
        project_projectTitle02: "跑跑糖（暂定）",
        project_projectText02: "玩家将化身充满好奇心的考古学家，踏上一场跨越奇幻地貌的寻宝大冒险！从机关重重的神秘古代遗迹、阳光明媚的失落海岛，甚至云端之上的天空之巅。在立体多变的 3D 关卡中灵活奔跑、跳跃与攀爬，破解远古谜题，收集失落的珍贵文物，揭开沉睡在历史尽头的秘密！",
        project_projectGenre02: "平台跳跃、3D、冒险、动作、宝物收集，探索、单人 ",
        contact_desc: "请通过表单与我取得联系...",
        contact_email: "您的邮箱地址：",
        contact_sub: "您的邮件标题：",
        contact_call: "我该如何称呼您?",
        contact_name: "您的名字? (可使用化名)",
        contact_message: "您的内容：",
        footer_rights: "© 2026 我的个人主页. All Rights Reserved.",
        blog_back: "&larr; 返回列表"
    },
    de: {
        header_title: "Willkommen im StephenTang-Space!",
        header_subtitle: "Dokumentation von Spielen und Indie-Entwicklung",
        home_heading: "Startseite & Einführung",
        home_text1: "Hallo! Willkommen in meinem persönlichen Indie-Blog. Hier dokumentiere ich meine Reise in der Spieleentwicklung und den Technikalltag.",
        home_text2: "Über die Navigationsleiste oben haben Sie die Möglichkeit, meine Projekte anzusehen, mehr über meinen Hintergrund zu erfahren oder mit mir in Kontakt zu treten.",
        about_desc: "Hey, ich bin Stephen – aber du kannst mich auch gerne Tang nennen. Willkommen auf meiner Website!",
        about_text01: "Ich bin ein echter Nerd mit einem Doppel-Bachelor in Technischer Mechanik und Informatik.",
        about_text02: "Als leidenschaftlicher Gamer und Spieleentwickler nutze ich diesen Ort, um meine Reise durch die Spieleentwicklung zu dokumentieren und meine eigenen Projekte vorzustellen.",
        nav_home: '<img src="Image/Home.png" class="nav_avatar" alt="Home">Startseite',
        nav_blog: '<img src="Image/Blog.png" class="nav_avatar" alt="Blog">Blog & Moment',
        nav_projects: '<img src="Image/Projects.png" class="nav_avatar" alt="Projects">Projekte',
        nav_about: '<img src="Image/AboutMe.png" class="nav_avatar" alt="About">Über mich',
        nav_contact: '<img src="Image/ContactMe.png" class="nav_avatar" alt="Contact">Kontakt',
        blog_title01: "Meine eigene Website ist endlich online!",
        blog_title02: "Wenn Indie-Entwicklung auf KI trifft: Ein Jahr Feinschliff oder eine ganze Welt mit einem Satz?",
        blog_title03: "Pfoten Abenteuer - Ein 2D - Abenteuer auf der Suche nach dem Herrchen",
        blog_intro01: "Bleibt dran, es kommt noch einiges auf euch zu!",
        blog_intro02: "Wie weit KI in der Spieleentwicklung wirklich gehen kann?",
        blog_intro03:"„Pfoten Abenteuer“ ist ein 2D-Adventure-Puzzle-Spiel im Side-Scrolling-Format, das sich durch einen cartoonartigen Grafikstil auszeichnet. Die Spieler steuern eine Katze sowie einen Hund, die gemeinsam ihren verschwundenen Herrchen suchen.",
        project_genre: "Genre:",
        project_projectTitle01: "Pfoten Abenteuer (Early Access)",
        project_projectText01: "Es war eigentlich ein ganz gewöhnlicher Mittag. Doch ihr Herrchen Charles, der am Nachmittag zuvor nur kurz zum Einkaufen weggegangen war, kam einfach nicht mehr zurück. Seine beiden kleinen Haustiere – Kätzchen Dylan und Hündchen Amy – begannen, sich auf die Suche nach ihrem Herrchen...",
        project_projectGenre01: "Einzelspieler, Zwei Protagonisten, 2D, Abenteuer, Rätsel",
        project_projectTitle02: "Run, Tang! Run!",
        project_projectText02: "Schlüpfe in die Rolle von einem neugierigen und geschickten Archäologen, und begib dich auf eine spannende Schatzsuche durch atemberaubende Welten! Renne, springe und klettere durch fallenreiche antike Ruinen, sonnenüberflutete vergessene Inseln und schwebende Heiligtümer hoch über den Wolken. Meistere abwechslungsreiche 3D-Plattformer-Herausforderungen, löse uralte Rätsel und sammle verschollene Relikte, um die Geheimnisse der Geschichte zu lüften!",
        project_projectGenre02: "Plattformer, 3D, Action, Collectathon, Erkundung, Einzelspieler",
        contact_desc: "Bitte kontaktiere mich über das Formular...",
        contact_email: "Wie kann ich mit Ihnen in Kontakt treten?",
        contact_sub: "Betreffzeile der E-Mail:",
        contact_call: "HWie soll ich Sie ansprechen?",
        contact_name: "Wie lautet Ihr Name? (Sie können auch ein Pseudonym verwenden)",
        contact_message: "Was möchten Sie mir mitteilen?",
        footer_rights: "© 2026 Meine persönliche Seite. Alle Rechte vorbehalten.",
        blog_back: "&larr; Zurück zur Liste"
    }
};

(function () {
    const HTML_LANG = { zh: 'zh-CN', en: 'en', de: 'de' };
    const original = {};   // 页面里原本的英文内容
    let extra = {};        // 本篇文章自己的翻译

    function collectOriginal() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (!(key in original)) original[key] = el.innerHTML;
        });
    }

    window.changeLanguage = function (lang) {
        const dict = Object.assign({}, COMMON[lang] || {}, extra[lang] || {});
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (lang === 'en') {
                if (key in original) el.innerHTML = original[key];
            } else if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });
        document.documentElement.lang = HTML_LANG[lang] || 'en';

        try { localStorage.setItem('lang', lang); } catch (e) { }
        const menu = document.querySelector('.lang-menu');      
        if (menu) menu.classList.remove('show');
    };

    window.initPostLang = function (postTranslations, bindMenu) {
        extra = postTranslations || {};
        collectOriginal();

        const btn = document.querySelector('.lang-btn');
        const menu = document.querySelector('.lang-menu');
        if (btn && menu) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                menu.classList.toggle('show');
            });
            window.addEventListener('click', function () {
                menu.classList.remove('show');
            });
        }

        let saved = null;
        try { saved = localStorage.getItem('lang'); } catch (e) { }
        if (saved && saved !== 'en') window.changeLanguage(saved);
    };
})();