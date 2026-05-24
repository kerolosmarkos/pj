/* =========================
   LANGUAGE / I18N MODULE
   Supports:
   - English
   - Arabic
   - RTL / LTR
   - LocalStorage
   - JSON files with fallback
========================= */

const FALLBACK_TRANSLATIONS = {
    en: {
        loaderText: "Luxury Estates",

        navHome: "Home",
        navProperties: "Properties",
        navAbout: "About Us",
        navServices: "Services",
        navProjects: "Projects",
        navTestimonials: "Testimonials",
        navContact: "Contact",

        exploreProperties: "Explore Properties",
        bookConsultation: "Book Consultation",
        viewAllProperties: "View All Properties",
        search: "Search",
        all: "All",
        location: "Location",
        allLocations: "All Locations",
        propertyType: "Property Type",
        allTypes: "All Types",
        maxPrice: "Max Price",
        anyPrice: "Any Price",
        bedrooms: "Bedrooms",

        villa: "Villa",
        penthouse: "Penthouse",
        mansion: "Mansion",
        apartment: "Apartment",
        waterfront: "Waterfront",

        homeEyebrow: "Exclusive Luxury Living",
        homeHeroTitle: "Discover Exceptional Homes For Extraordinary Lives",
        homeHeroText: "Explore premium villas, penthouses, waterfront mansions and investment-grade residences in the world’s most prestigious locations.",
        featuredEyebrow: "Featured Listings",
        featuredTitle: "Curated Luxury Properties",
        featuredText: "Hand-selected residences designed for comfort, status and long-term value.",
        whyEyebrow: "Why Choose Us",
        whyTitle: "A Premium Real Estate Experience",
        privateListings: "Private Listings",
        privateListingsText: "Access exclusive off-market homes and confidential opportunities.",
        expertNegotiation: "Expert Negotiation",
        expertNegotiationText: "Our senior advisors negotiate with precision and discretion.",
        investmentInsight: "Investment Insight",
        investmentInsightText: "Data-backed guidance for high-value real estate acquisitions.",
        clientStories: "Client Stories",
        homeTestimonial: "Aurum Estates delivered a world-class experience from viewing to closing. Their discretion, market knowledge and attention to detail were exceptional.",
        homeowner: "Beverly Hills Homeowner",

        yearsExperience: "Years Experience",
        happyClients: "Happy Clients",
        soldProperties: "Sold Properties",
        globalAwards: "Global Awards",

        aboutEyebrow: "Our Legacy",
        aboutTitle: "About Aurum Estates",
        aboutSubtitle: "Luxury advisory, private access and real estate excellence since 2001.",
        companyStory: "Company Story",
        aboutStoryTitle: "Redefining Luxury Real Estate",
        aboutStoryText1: "Aurum Estates was founded to serve clients who expect more than ordinary brokerage.",
        aboutStoryText2: "We combine market intelligence, private networks, design insight and white-glove service.",
        mission: "Mission",
        missionText: "To deliver exceptional real estate outcomes through discretion, expertise and tailored advisory.",
        vision: "Vision",
        visionText: "To become the world’s most trusted luxury real estate partner for elite clients and investors.",
        ceoMessage: "CEO Message",
        ceoText: "Every property is more than a transaction. It is a lifestyle decision and a legacy investment.",
        leadership: "Leadership",
        teamTitle: "Meet Our Experts",
        founderCeo: "Founder & CEO",
        propertyAdvisor: "Luxury Property Advisor",
        investmentDirector: "Investment Director",
        timeline: "Timeline",
        journeyTitle: "Our Journey",
        timeline1: "Aurum Estates founded in Beverly Hills.",
        timeline2: "Expanded into waterfront and private estate markets.",
        timeline3: "Launched global investment advisory division.",
        timeline4: "Recognized as a leading premium real estate brand.",

        propertiesEyebrow: "Exclusive Listings",
        propertiesTitle: "Luxury Properties",
        propertiesSubtitle: "Browse villas, mansions, apartments and penthouses in prestigious locations.",
        searchPlaceholder: "Search location or property",
        viewDetails: "View Details",
        noProperties: "No properties found",
        noPropertiesText: "Try changing your search or filter criteria.",
        requestViewing: "Request Private Viewing",
        beds: "Beds",
        baths: "Baths",
        sqft: "sqft",

        services: "Services",
        servicesEyebrow: "White-Glove Advisory",
        servicesTitle: "Luxury Real Estate Services",
        servicesSubtitle: "Tailored real estate solutions for buyers, sellers, investors and private clients.",
        servicesSectionTitle: "Complete Property Solutions",
        buyProperty: "Buy Property",
        sellProperty: "Sell Property",
        investments: "Investments",
        consulting: "Consulting",
        mortgage: "Mortgage Support",
        relocation: "Relocation",
        buyText: "Access exclusive residences and private off-market listings.",
        sellText: "Position your property for maximum value and premium buyers.",
        investmentText: "Build a strategic portfolio with high-value real estate assets.",
        consultingText: "Receive expert guidance on markets, valuation and timing.",
        mortgageText: "Connect with trusted premium financing partners.",
        relocationText: "End-to-end relocation support for global clients and executives.",
        process: "Process",
        processTitle: "Simple, Private, Effective",
        discovery: "Discovery",
        discoveryText: "We understand your goals, timeline and lifestyle.",
        curation: "Curation",
        curationText: "We shortlist properties that match your expectations.",
        negotiation: "Negotiation",
        negotiationText: "We handle pricing, terms and due diligence.",
        closing: "Closing",
        closingText: "We coordinate a smooth transaction experience.",

        projectsEyebrow: "Signature Portfolio",
        projectsTitle: "Luxury Projects",
        projectsSubtitle: "Explore our finest residences, private estates and architectural landmarks.",
        gallery: "Gallery",
        galleryTitle: "Recent Luxury Projects",

        testimonialsEyebrow: "Client Reviews",
        testimonialsTitle: "Testimonials",
        testimonialsSubtitle: "Trusted by homeowners, investors, executives and international buyers.",
        reviewsTitle: "Luxury Service, Proven Results",
        review1: "Aurum Estates sold our mansion above asking price while protecting our privacy.",
        review2: "Their investment insight helped us secure a waterfront property with outstanding upside.",
        review3: "Professional, elegant and precise. The entire buying journey felt effortless.",

        contactEyebrow: "Private Consultation",
        contactTitle: "Contact Aurum Estates",
        contactSubtitle: "Speak with our luxury property advisors today.",
        sendMessage: "Send Message",
        contactFormTitle: "Start Your Real Estate Journey",
        fullName: "Full Name",
        email: "Email",
        phone: "Phone",
        interest: "Interest",
        message: "Message",
        selectService: "Select Service",
        submitRequest: "Submit Request",
        namePlaceholder: "Your full name",
        emailPlaceholder: "you@example.com",
        phonePlaceholder: "+1 800 555 0199",
        messagePlaceholder: "Tell us about your goals",
        addressLabel: "Address",
        socialLinks: "Social Links",

        nameError: "Please enter your full name.",
        emailError: "Please enter a valid email address.",
        phoneError: "Please enter a valid phone number.",
        messageError: "Message must be at least 10 characters.",
        formError: "Please correct the highlighted fields.",
        formSuccess: "Thank you. Your request has been submitted successfully.",

        quickLinks: "Quick Links",
        contactInfo: "Contact Info",
        footerText: "Luxury real estate advisory for premium residences, investments and private property portfolios.",
        address: "900 Luxury Avenue, Beverly Hills",
        copyright: "© 2026 Aurum Estates. All Rights Reserved."
    },

    ar: {
        loaderText: "عقارات فاخرة",

        navHome: "الرئيسية",
        navProperties: "العقارات",
        navAbout: "من نحن",
        navServices: "الخدمات",
        navProjects: "المشاريع",
        navTestimonials: "آراء العملاء",
        navContact: "تواصل معنا",

        exploreProperties: "استكشف العقارات",
        bookConsultation: "احجز استشارة",
        viewAllProperties: "عرض كل العقارات",
        search: "بحث",
        all: "الكل",
        location: "الموقع",
        allLocations: "كل المواقع",
        propertyType: "نوع العقار",
        allTypes: "كل الأنواع",
        maxPrice: "أعلى سعر",
        anyPrice: "أي سعر",
        bedrooms: "غرف النوم",

        villa: "فيلا",
        penthouse: "بنتهاوس",
        mansion: "قصر",
        apartment: "شقة",
        waterfront: "واجهة بحرية",

        homeEyebrow: "حياة فاخرة حصرية",
        homeHeroTitle: "اكتشف منازل استثنائية لحياة استثنائية",
        homeHeroText: "استكشف فلل فاخرة وبنتهاوس وقصور بحرية وعقارات استثمارية في أرقى المواقع العالمية.",
        featuredEyebrow: "عقارات مميزة",
        featuredTitle: "عقارات فاخرة مختارة بعناية",
        featuredText: "مساكن مختارة تجمع بين الراحة والمكانة والقيمة طويلة المدى.",
        whyEyebrow: "لماذا تختارنا",
        whyTitle: "تجربة عقارية فاخرة",
        privateListings: "عقارات خاصة",
        privateListingsText: "وصول إلى عقارات حصرية وفرص سرية غير معلنة.",
        expertNegotiation: "تفاوض احترافي",
        expertNegotiationText: "مستشارونا الكبار يتفاوضون بدقة وسرية.",
        investmentInsight: "رؤية استثمارية",
        investmentInsightText: "إرشاد مدعوم بالبيانات لاقتناء عقارات عالية القيمة.",
        clientStories: "قصص العملاء",
        homeTestimonial: "قدمت أوروم إستيتس تجربة عالمية المستوى من المعاينة حتى الإغلاق. السرية والمعرفة بالسوق والاهتمام بالتفاصيل كانت استثنائية.",
        homeowner: "مالكة منزل في بيفرلي هيلز",

        yearsExperience: "سنوات خبرة",
        happyClients: "عملاء سعداء",
        soldProperties: "عقارات مباعة",
        globalAwards: "جوائز عالمية",

        aboutEyebrow: "إرثنا",
        aboutTitle: "عن أوروم إستيتس",
        aboutSubtitle: "استشارات فاخرة ووصول خاص وتميز عقاري منذ عام 2001.",
        companyStory: "قصة الشركة",
        aboutStoryTitle: "إعادة تعريف العقارات الفاخرة",
        aboutStoryText1: "تأسست أوروم إستيتس لخدمة العملاء الذين يتوقعون أكثر من الوساطة التقليدية.",
        aboutStoryText2: "نجمع بين ذكاء السوق والشبكات الخاصة والرؤية التصميمية والخدمة الراقية.",
        mission: "الرسالة",
        missionText: "تحقيق نتائج عقارية استثنائية من خلال السرية والخبرة والاستشارات المصممة خصيصاً.",
        vision: "الرؤية",
        visionText: "أن نصبح الشريك العقاري الفاخر الأكثر ثقة للعملاء والمستثمرين المميزين.",
        ceoMessage: "رسالة المدير التنفيذي",
        ceoText: "كل عقار هو أكثر من صفقة؛ إنه قرار أسلوب حياة واستثمار إرث.",
        leadership: "القيادة",
        teamTitle: "تعرف على خبرائنا",
        founderCeo: "المؤسس والرئيس التنفيذي",
        propertyAdvisor: "مستشارة عقارات فاخرة",
        investmentDirector: "مدير الاستثمار",
        timeline: "الخط الزمني",
        journeyTitle: "رحلتنا",
        timeline1: "تأسست أوروم إستيتس في بيفرلي هيلز.",
        timeline2: "توسعنا إلى عقارات الواجهات البحرية والقصور الخاصة.",
        timeline3: "إطلاق قسم الاستشارات الاستثمارية العالمية.",
        timeline4: "الاعتراف بنا كعلامة رائدة في العقارات الفاخرة.",

        propertiesEyebrow: "قوائم حصرية",
        propertiesTitle: "عقارات فاخرة",
        propertiesSubtitle: "تصفح فللاً وقصوراً وشققاً وبنتهاوس في مواقع مرموقة.",
        searchPlaceholder: "ابحث عن موقع أو عقار",
        viewDetails: "عرض التفاصيل",
        noProperties: "لم يتم العثور على عقارات",
        noPropertiesText: "حاول تغيير معايير البحث أو الفلترة.",
        requestViewing: "طلب معاينة خاصة",
        beds: "غرف",
        baths: "حمامات",
        sqft: "قدم²",

        services: "الخدمات",
        servicesEyebrow: "استشارات راقية",
        servicesTitle: "خدمات عقارية فاخرة",
        servicesSubtitle: "حلول عقارية مصممة للمشترين والبائعين والمستثمرين والعملاء الخاصين.",
        servicesSectionTitle: "حلول عقارية متكاملة",
        buyProperty: "شراء عقار",
        sellProperty: "بيع عقار",
        investments: "استثمارات",
        consulting: "استشارات",
        mortgage: "دعم التمويل العقاري",
        relocation: "الانتقال",
        buyText: "وصول إلى مساكن حصرية وعقارات خاصة غير معلنة.",
        sellText: "تسويق عقارك لتحقيق أعلى قيمة وجذب المشترين المميزين.",
        investmentText: "بناء محفظة استراتيجية بأصول عقارية عالية القيمة.",
        consultingText: "احصل على إرشاد خبير حول الأسواق والتقييم والتوقيت.",
        mortgageText: "تواصل مع شركاء تمويل موثوقين للعقارات الفاخرة.",
        relocationText: "دعم شامل للانتقال للعملاء العالميين والتنفيذيين.",
        process: "العملية",
        processTitle: "بسيطة، خاصة، فعالة",
        discovery: "الاكتشاف",
        discoveryText: "نفهم أهدافك وجدولك الزمني وأسلوب حياتك.",
        curation: "الاختيار",
        curationText: "نختار عقارات تتوافق مع توقعاتك.",
        negotiation: "التفاوض",
        negotiationText: "نتولى الأسعار والشروط والفحص اللازم.",
        closing: "الإغلاق",
        closingText: "ننسق تجربة صفقة سلسة.",

        projectsEyebrow: "محفظة مميزة",
        projectsTitle: "مشاريع فاخرة",
        projectsSubtitle: "استكشف أفضل مساكننا وقصورنا الخاصة ومعالمنا المعمارية.",
        gallery: "المعرض",
        galleryTitle: "أحدث المشاريع الفاخرة",

        testimonialsEyebrow: "آراء العملاء",
        testimonialsTitle: "الشهادات",
        testimonialsSubtitle: "موثوق بنا من ملاك المنازل والمستثمرين والتنفيذيين والمشترين الدوليين.",
        reviewsTitle: "خدمة فاخرة ونتائج مثبتة",
        review1: "باعت أوروم إستيتس قصرنا بسعر أعلى من المطلوب مع الحفاظ على خصوصيتنا.",
        review2: "ساعدتنا رؤيتهم الاستثمارية في الحصول على عقار بحري بفرصة نمو ممتازة.",
        review3: "احترافية وأناقة ودقة. كانت رحلة الشراء بأكملها سهلة للغاية.",

        contactEyebrow: "استشارة خاصة",
        contactTitle: "تواصل مع أوروم إستيتس",
        contactSubtitle: "تحدث اليوم مع مستشارينا للعقارات الفاخرة.",
        sendMessage: "إرسال رسالة",
        contactFormTitle: "ابدأ رحلتك العقارية",
        fullName: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "الهاتف",
        interest: "الاهتمام",
        message: "الرسالة",
        selectService: "اختر الخدمة",
        submitRequest: "إرسال الطلب",
        namePlaceholder: "اكتب اسمك الكامل",
        emailPlaceholder: "you@example.com",
        phonePlaceholder: "+1 800 555 0199",
        messagePlaceholder: "أخبرنا عن أهدافك",
        addressLabel: "العنوان",
        socialLinks: "روابط التواصل",

        nameError: "يرجى إدخال الاسم الكامل.",
        emailError: "يرجى إدخال بريد إلكتروني صحيح.",
        phoneError: "يرجى إدخال رقم هاتف صحيح.",
        messageError: "يجب أن تكون الرسالة 10 أحرف على الأقل.",
                formError: "يرجى تصحيح الحقول المحددة.",
        formSuccess: "شكراً لك. تم إرسال طلبك بنجاح.",

        quickLinks: "روابط سريعة",
        contactInfo: "معلومات التواصل",
        footerText: "استشارات عقارية فاخرة للمساكن الراقية والاستثمارات والمحافظ العقارية الخاصة.",
        address: "900 شارع الفخامة، بيفرلي هيلز",
        copyright: "© 2026 أوروم إستيتس. جميع الحقوق محفوظة."
    }
};

let currentTranslations = {};
let currentLanguage = localStorage.getItem("aurum-language") || "en";

document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
});

/**
 * Initialize language system.
 */
async function initLanguage() {
    await setLanguage(currentLanguage, false);

    const toggle = document.getElementById("languageToggle");

    if (toggle) {
        toggle.addEventListener("click", async () => {
            const nextLanguage = currentLanguage === "en" ? "ar" : "en";
            await setLanguage(nextLanguage, true);
        });
    }
}

/**
 * Set active website language.
 */
async function setLanguage(language, save = true) {
    currentLanguage = language;

    if (save) {
        localStorage.setItem("aurum-language", language);
    }

    currentTranslations = await loadTranslations(language);

    applyDocumentDirection(language);
    translatePage();
    updateLanguageButton();

    window.dispatchEvent(
        new CustomEvent("aurum-language-change", {
            detail: {
                language,
                translations: currentTranslations
            }
        })
    );
}

/**
 * Load JSON translation file.
 * Falls back automatically if local file loading is blocked by browser.
 */
async function loadTranslations(language) {
    const prefix = window.location.pathname.includes("/pages/") ? "../" : "";

    try {
        const response = await fetch(`${prefix}lang/${language}.json`, {
            cache: "no-store"
        });

        if (!response.ok) {
            throw new Error("Translation file not found.");
        }

        return await response.json();
    } catch (error) {
        return FALLBACK_TRANSLATIONS[language] || FALLBACK_TRANSLATIONS.en;
    }
}

/**
 * Apply RTL/LTR settings.
 */
function applyDocumentDirection(language) {
    const html = document.documentElement;

    html.lang = language;
    html.dir = language === "ar" ? "rtl" : "ltr";
}

/**
 * Translate visible text and placeholders.
 */
function translatePage() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;

        if (currentTranslations[key]) {
            element.textContent = currentTranslations[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;

        if (currentTranslations[key]) {
            element.setAttribute("placeholder", currentTranslations[key]);
        }
    });

    document.querySelectorAll("[data-i18n-title]").forEach((element) => {
        const key = element.dataset.i18nTitle;

        if (currentTranslations[key]) {
            element.setAttribute("title", currentTranslations[key]);
        }
    });
}

/**
 * Update navbar language button.
 */
function updateLanguageButton() {
    const button = document.getElementById("languageToggle");

    if (!button) return;

    button.textContent = currentLanguage === "en" ? "AR" : "EN";
}

/**
 * Translation helper exposed globally.
 */
function t(key, fallback = "") {
    return currentTranslations[key] || FALLBACK_TRANSLATIONS[currentLanguage]?.[key] || fallback || key;
}

window.AurumI18n = {
    setLanguage,
    t,
    getLanguage: () => currentLanguage,
    getTranslations: () => currentTranslations
};