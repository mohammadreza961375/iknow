// config.js - تمام دیتای پروژه

export const siteData = {
    // ========== اطلاعات پایه ==========
    name: "ناینا ایوا",
    birthday: "6 خرداد 1370",
    email: "hello@nayna.com",
    phone: "+123 456 7890",
    address: "تبریز خیابان شهرداری",
    nationality: "بنگلادشی",
    heroText: "طراح گرافیک و وبسایت حرفه ای هستم",
    cvLink: "images/cv/1.jpg",
    logoLight: "images/logo/light.png",

    // ========== متن‌های بخش Hero ==========
    hero: {
        subtitle: "سلام",
        name: "ناینا ایوا",
        text: "طراح گرافیک و وبسایت حرفه ای هستم",
        signImage: "images/hero/sign.png",
        avatarImage: "images/hero/11.jpg",
        backgroundImage: "/images/hero-2.jpg"
    },

    // ========== متن‌های درباره من ==========
    about: {
        title: "درباره من",
        subtitle: "طراح گرافیک حرفه ای",
        bigText: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ",
        description: "سلام! نام من ناینا اوا است. من طراح UI/UX هستم و بسیار مشتاقو متعهد به کارم هستم. با 20 سال تجربه به عنوان یک طراح گرافیک حرفه ای، مهارت ها و دانش لازم برای موفقیت پروژه شما را به دست آورده ام.",
        imageThumb: "images/thumbs/35-44.jpg",
        imageMain: "images/hero/13.jpg",
        infoList: [
            { label: "نام", value: "ناینا ایوا" },
            { label: "تولد", value: "6 خرداد 1370" },
            { label: "ایمیل", value: "hello@nayna.com" },
            { label: "تلفن", value: "+123 456 7890" },
            { label: "آدرس", value: "تبریز خیابان شهرداری" },
            { label: "ملیت", value: "بنگلادشی" }
        ]
    },

    // ========== رزومه ==========
    resume: {
        title: "رزومه",
        subtitle: "ترکیبی از مهارت و تجربه",
        educations: [
            { title: "علوم شناختی", university: "دانشگاه ماین", year: "2018 - 2020", text: "هدف علوم شناختی درک اصول هوش است با این امید که این امر به درک بهتر منجر شود." },
            { title: "مهندسی عمران", university: "دانشگاه تگزاس", year: "2016 - 2017", text: "مهندسی عمران بدون شک قدیمی ترین رشته مهندسی است. این به محیط ساخته شده می پردازد و می توان آن را به اولین باری که کسی سقفی را قرار داد مربوط کرد." },
            { title: "لیسانس علوم", university: "دانشگاه داکا", year: "2012 - 2015", text: "این پروژه پایان نامه نامیده می شود و معمولاً در حضور جمعی از افراد از جمله اساتید دانشگاه ارائه می شود که آن را ارزیابی کرده و به دانشجو اجازه می دهند." }
        ],
        experiences: [
            { title: "طراحی گرافیک", company: "بازار انواتو", year: "2018 - تا کنون", text: "توسعه دهندگان وب ساختار اصلی یک وب سایت را با استفاده از زبان های برنامه نویسی می سازند، در حالی که طراحان از نظر بصری خلاق تر و متمرکز بر کاربر هستند." },
            { title: "طراح خلاق", company: "بهانو دیجیتال", year: "2015 - 2017", text: "توسعه دهندگان وب ساختار اصلی یک وب سایت را با استفاده از زبان های برنامه نویسی می سازند، در حالی که طراحان از نظر بصری خلاق تر و متمرکز بر کاربر هستند." }
        ],
        personalSkills: [
            { name: "مدیریت زمان", value: 90 },
            { name: "کارایی", value: 70 },
            { name: "تمامیت", value: 80 }
        ],
        softwareSkills: [
            { name: "آفیس", value: 0.8 },
            { name: "فتوشاپ", value: 0.75 },
            { name: "تصویرگر", value: 0.9 },
            { name: "فیگما", value: 0.65 }
        ]
    },

    // ========== نمونه کارها ==========
    portfolio: {
        title: "رزومه",
        subtitle: "کارهای من که برای مشتریان انجام دادم",
        filters: [
            { name: "همه", filter: "*", class: "current" },
            { name: "ویمئو", filter: ".vimeo" },
            { name: "یوتیوب", filter: ".youtube" },
            { name: "ساوندکلود", filter: ".soundcloud" },
            { name: "جزئیات", filter: ".detail" }
        ],
        items: [
            { class: "vimeo", img: "1.jpg", type: "ویمئو", title: "صوتی", url: "https://vimeo.com/337293658", popupClass: "popup-vimeo" },
            { class: "youtube", img: "2.jpg", type: "یوتیوب", title: "ویدئو", url: "https://www.youtube.com/watch?v=7e90gBu4pas", popupClass: "popup-youtube" },
            { class: "soundcloud", img: "3.jpg", type: "ساوندکلود", title: "لورم ایپسوم", url: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/471954807", popupClass: "soundcloude_link mfp-iframe audio" },
            { class: "youtube", img: "6.jpg", type: "یوتیوب", title: "ماشین مدل", url: "https://www.youtube.com/watch?v=l-epKcOA7RQ", popupClass: "popup-youtube" },
            { class: "vimeo", img: "7.jpg", type: "ویمئو", title: "ساعت هوشمند", url: "https://vimeo.com/337292310", popupClass: "popup-vimeo" }
        ]
    },

    // ========== خدمات ==========
    services: {
        title: "خدمات",
        subtitle: "هرگز با کیفیت سازش نکنید",
        list: [
            { icon: "squares.svg", title: "وایرفریمینگ", text: "توسعه وب، ساخت و نگهداری وب سایت ها است. این کار است که ...", img: "1.jpg" },
            { icon: "physics.svg", title: "نمونه اولیه", text: "توسعه وب، ساخت و نگهداری وب سایت ها است. این کار است که ...", img: "2.jpg" },
            { icon: "web.svg", title: "طراحی", text: "توسعه وب، ساخت و نگهداری وب سایت ها است. این کار است که ...", img: "3.jpg" },
            { icon: "user.svg", title: "خلقت شخصی", text: "توسعه وب، ساخت و نگهداری وب سایت ها است. این کار است که ...", img: "4.jpg" },
            { icon: "briefcase.svg", title: "پروژه", text: "توسعه وب، ساخت و نگهداری وب سایت ها است. این کار است که ...", img: "5.jpg" },
            { icon: "writing_2.svg", title: "تجربه طراحی", text: "توسعه وب، ساخت و نگهداری وب سایت ها است. این کار است که ...", img: "6.jpg" }
        ]
    },

    // ========== نظرات مشتریان ==========
    testimonials: {
        title: "نظر مشتری",
        subtitle: "آنچه مردم در مورد من می گویند",
        list: [
            { name: "کری هادسون", job: "طراح", img: "1.jpg", text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است" },
            { name: "کری هادسون", job: "طراح", img: "2.jpg", text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است" },
            { name: "آلبرت واکر", job: "خواننده", img: "3.jpg", text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است" },
            { name: "آرنولد هوکینز", job: "عکاس", img: "4.jpg", text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است" },
            { name: "هاله بروکلین", job: "مدل مد", img: "5.jpg", text: "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است" }
        ]
    },

    // ========== وبلاگ ==========
    blog: {
        title: "وبلاگ",
        subtitle: "آخرین آموزش های من",
        posts: [
            { category: "طراحی وب", title: "نحوه ایجاد یک وب سایت با استفاده از وردپرس", img: "1.jpg" },
            { category: "برند", title: "تیم Angular درخواست ها را ساده می کند", img: "2.jpg" },
            { category: "گرافیک", title: "نحوه مدیریت خطاها در React Javascript", img: "3.jpg" }
        ]
    },

    // ========== تماس ==========
    contact: {
        title: "تماس با من",
        subtitle: "برای انجام کار با من تماس بگیرید",
        info: [
            { icon: "smartphone.svg", title: "تماس", value: "+123 456 7890", isLink: false },
            { icon: "letter.svg", title: "ایمیل", value: "hello@iknow.com", isLink: true, linkUrl: "#" },
            { icon: "placeholder.svg", title: "آدرس", value: "تبریز خیابان اول", isLink: false }
        ],
        form: {
            action: "/",
            method: "post",
            successMessage: "پیام شما دریافت شد، به زودی با شما تماس خواهیم گرفت.",
            emptyNotice: "لطفا فیلدهای مورد نیاز را پر کنید",
            buttonText: "ارسال",
            fields: [
                { id: "name", type: "text", placeholder: "نام شما" },
                { id: "email", type: "text", placeholder: "ایمیل شما" },
                { id: "phone", type: "number", placeholder: "تلفن شما" },
                { id: "subject", type: "text", placeholder: "موضوع" }
            ]
        }
    },

    // ========== فوتر ==========
    footer: {
        copyright: "ترجمه و راستچینی © ",
        authorLink: "https://www.mellatweb.com/",
        authorName: "ملت وب",
        links: [
            { name: "قوانین", url: "#" },
            { name: "حریم خصوصی", url: "#" },
            { name: "ورود", url: "#" }
        ]
    },

    // ========== هدر ==========
    header: {
        logo: "images/logo/light.png",
        cvLink: "images/cv/1.jpg",
        cvText: "دانلود رزومه"
    },

    // ========== منو ==========
    menuItems: [
        { name: "خانه", href: "#home", icon: "squares.svg" },
        { name: "درباره من", href: "#about", icon: "archive.svg" },
        { name: "رزومه", href: "#resume", icon: "contacs.svg" },
        { name: "نمونه کار", href: "#portfolio", icon: "briefcase.svg" },
        { name: "خدمات", href: "#service", icon: "gear.svg" },
        { name: "صدای مشتری", href: "#testimonials", icon: "message.svg" },
        { name: "وبلاگ", href: "#news", icon: "writing.svg" },
        { name: "تماس", href: "#contact", icon: "letter.svg" }
    ],

    // ========== لینک‌های اجتماعی ==========
    socialLinks: [
        { icon: "facebook-2.svg", url: "#", name: "facebook" },
        { icon: "twitter-2.svg", url: "#", name: "twitter" },
        { icon: "youtube-3.svg", url: "#", name: "youtube" }
    ],

    // ========== منوی موبایل ==========
    mobileMenuItems: [
        { name: "خانه", href: "#home" },
        { name: "درباره", href: "#about" },
        { name: "رزومه", href: "#resume" },
        { name: "نمونه کار", href: "#portfolio" },
        { name: "خدمات", href: "#service" },
        { name: "نظرات", href: "#testimonials" },
        { name: "وبلاگ", href: "#news" },
        { name: "تماس", href: "#contact" }
    ]
};