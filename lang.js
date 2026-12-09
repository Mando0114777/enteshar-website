/* Enteshar Real Estate bilingual switcher
   Add <script src="lang.js"></script> just before </body> on every HTML page. */
(() => {
  const translations = {
  "الرئيسية": "Home",
  "من نحن": "About Us",
  "خدماتنا": "Our Services",
  "الفرص العقارية": "Properties",
  "معرض الصور": "Gallery",
  "تواصل معنا": "Contact Us",
  "شريككم في رحلتكم العقارية": "Your Partner in Real Estate",
  "نحو فرص عقارية أوسع": "More Opportunities",
  "واستثمار أكثر ثقة": "More Confident Investments",
  "حلول عقارية متكاملة تقوم على الاحترافية والشفافية وفهم احتياجاتكم.": "Integrated real estate solutions built on professionalism, transparency, and understanding your needs.",
  "استكشف الفرص العقارية": "Explore Properties",
  "انتشار العقارية": "Enteshar Real Estate",
  "نفتح آفاقًا أوسع للفرص العقارية": "Opening Wider Horizons for Real Estate Opportunities",
  "نرافقكم بخدمات عقارية متنوعة وتجربة موثوقة في كل خطوة.": "We support you with diverse real estate services and a trusted experience at every step.",
  "التسويق العقاري": "Real Estate Marketing",
  "تسويق احترافي يبرز قيمة العقار ويصل به إلى العملاء المناسبين.": "Professional marketing that highlights a property's value and reaches the right clients.",
  "البيع والشراء": "Buying & Selling",
  "مساندة في خطوات البيع والشراء للوصول إلى قرارات مدروسة.": "Guidance through buying and selling to help you make informed decisions.",
  "إدارة الأملاك": "Property Management",
  "متابعة وإدارة الأملاك بما يدعم المحافظة على قيمتها.": "Managing and monitoring properties to help preserve their value.",
  "اكتشف جميع خدماتنا ←": "Explore All Services →",
  "فرص عقارية مختارة": "Selected Real Estate Opportunities",
  "قد تكون فرصتك القادمة هنا": "Your Next Opportunity Could Be Here",
  "تصفح الفرص": "Browse Properties",
  "© انتشار العقارية – جميع الحقوق محفوظة": "© Enteshar Real Estate – All Rights Reserved",
  "واتساب الإدارة 0560603888": "Management WhatsApp 0560603888",
  "تعرف علينا": "Get to Know Us",
  "رؤيتنا": "Our Vision",
  "تجربة عقارية موثوقة": "A Trusted Real Estate Experience",
  "انتشار العقارية مؤسسة متخصصة في تقديم الحلول والخدمات العقارية المتكاملة، ونسعى إلى بناء تجربة عقارية موثوقة تجمع بين الاحترافية والشفافية وفهم احتياجات العملاء.": "Enteshar Real Estate specializes in integrated real estate solutions and services. We aim to create a trusted experience built on professionalism, transparency, and an understanding of our clients' needs.",
  "نعمل على تقديم خدمات التسويق العقاري، والبيع والشراء، والتأجير، وإدارة الأملاك، والتقييم والاستشارات العقارية، والوساطة العقارية، من خلال أساليب عمل حديثة تهدف إلى تسهيل رحلة العميل وتحقيق أفضل الفرص العقارية.": "We provide real estate marketing, buying and selling, leasing, property management, valuation, consulting, and brokerage services through modern methods designed to simplify the client journey and identify valuable opportunities.",
  "نؤمن بأن العقار ليس مجرد أصل، بل فرصة واستثمار ومستقبل، ونسعى لأن نكون شريككم الموثوق في كل خطوة.": "We believe real estate is more than an asset; it is an opportunity, an investment, and a future. We strive to be your trusted partner at every step.",
  "حلول متكاملة": "Integrated Solutions",
  "خدماتنا العقارية": "Our Real Estate Services",
  "خدمات متنوعة لتلبية احتياجاتكم العقارية بثقة واحترافية.": "A range of services to meet your real estate needs with confidence and professionalism.",
  "ربط أطراف التعاملات والمساعدة في إتمام الصفقات.": "Connecting parties and supporting successful transactions.",
  "الوساطة العقارية": "Real Estate Brokerage",
  "التأجير": "Leasing",
  "حلول تأجيرية للملاك والمستأجرين.": "Leasing solutions for property owners and tenants.",
  "متابعة وإدارة الأملاك وتنظيم شؤونها.": "Property monitoring, management, and administration.",
  "التقييم العقاري": "Property Valuation",
  "رؤية لفهم قيمة العقار وفق معطيات السوق.": "Insights into property value based on market conditions.",
  "الاستشارات العقارية": "Real Estate Consulting",
  "استشارات لدعم خياراتكم وخططكم العقارية.": "Consulting to support your real estate decisions and plans.",
  "فرص مختارة": "Selected Opportunities",
  "تعرفوا على الفرص العقارية المتاحة لدى انتشار العقارية.": "Explore the real estate opportunities available through Enteshar Real Estate.",
  "متاح للإيجار": "Available for Lease",
  "أرض استثمارية – الخبر الشمالية": "Investment Land – Al Khobar Al Shamalia",
  "الخبر – حي الخبر الشمالية – الرمز البريدي 34429": "Al Khobar – Al Khobar Al Shamalia District – Postal Code 34429",
  "المساحة": "Area",
  "6,500 م² تقريبًا": "Approx. 6,500 m²",
  "نوع الأرض": "Land Type",
  "فضاء": "Vacant Land",
  "نوع العرض": "Offer Type",
  "إيجار": "Lease",
  "أرض استثمارية فضاء للإيجار، تقع في حي الخبر الشمالية بمدينة الخبر، بمساحة تقريبية تبلغ 6,500 متر مربع. مناسبة للأنشطة والمشروعات الاستثمارية والتجارية. السعر يحدد عند التواصل.": "Vacant investment land available for lease in Al Khobar Al Shamalia, Al Khobar, with an approximate area of 6,500 square meters. Suitable for commercial activities and investment projects. Price available upon inquiry.",
  "استفسر عبر واتساب": "Inquire via WhatsApp",
  "لإضافة فرص جديدة، استخدموا قسم «الفرص العقارية» في Pages CMS. عرض الإعلانات الجديدة تلقائيًا يتطلب ربط بيانات CMS بصفحة الموقع.": "To add new opportunities, use the Properties collection in Pages CMS. Automatically displaying new listings requires connecting CMS data to the website.",
  "لمحات عقارية": "Real Estate Highlights",
  "مساحات وتصاميم تلهم الطموح وتعكس عالم العقار.": "Spaces and designs that inspire ambition and reflect the world of real estate.",
  "تصميم عقاري توضيحي": "Illustrative real estate design",
  "تصميم داخلي توضيحي": "Illustrative interior design",
  "مبنى حديث توضيحي": "Illustrative modern building",
  "الصور في هذا القسم توضيحية فقط، وليست عقارات فعلية معروضة للبيع أو الإيجار.": "Images in this section are for illustrative purposes only and are not actual properties offered for sale or lease.",
  "نحن بالقرب منكم": "We Are Here for You",
  "يسعدنا استقبال استفساراتكم وطلباتكم.": "We welcome your inquiries and requests.",
  "يسعدنا تواصلكم": "We'd Love to Hear from You",
  "دعونا نبدأ رحلتكم العقارية معًا": "Let's Start Your Real Estate Journey Together",
  "للاستفسارات وطلب الخدمات، تواصلوا معنا عبر قنوات الاتصال التالية.": "For inquiries and service requests, contact us through the channels below.",
  "الإدارة": "Management",
  "المبيعات": "Sales",
  "واتساب الإدارة": "Management WhatsApp",
  "واتساب المبيعات": "Sales WhatsApp",
  "البريد الإلكتروني": "Email",
  "العنوان": "Address",
  "حي الخبر الشمالية – الساحل – مدينة الخبر – المملكة العربية السعودية": "Al Khobar Al Shamalia District – Al Sahel – Al Khobar – Saudi Arabia",
  "شعار انتشار العقارية": "Enteshar Real Estate logo",
  "صورة توضح موقع الأرض الاستثمارية في الخبر الشمالية": "Map showing the investment land location in Al Khobar Al Shamalia",
  "انتشار العقارية – نفتح آفاقًا أوسع للفرص العقارية.": "Enteshar Real Estate – Opening wider horizons for real estate opportunities."
};
  const titles = {
  "الرئيسية | انتشار العقارية": "Home | Enteshar Real Estate",
  "من نحن | انتشار العقارية": "About Us | Enteshar Real Estate",
  "خدماتنا | انتشار العقارية": "Our Services | Enteshar Real Estate",
  "الفرص العقارية | انتشار العقارية": "Properties | Enteshar Real Estate",
  "معرض الصور | انتشار العقارية": "Gallery | Enteshar Real Estate",
  "تواصل معنا | انتشار العقارية": "Contact Us | Enteshar Real Estate"
};
  const reverse = Object.fromEntries(Object.entries(translations).map(([ar,en]) => [en,ar]));
  const reverseTitles = Object.fromEntries(Object.entries(titles).map(([ar,en]) => [en,ar]));
  let current = 'ar';

  function setLanguage(lang) {
    const english = lang === 'en';
    const map = english ? translations : reverse;
    document.documentElement.lang = english ? 'en' : 'ar';
    document.documentElement.dir = english ? 'ltr' : 'rtl';
    document.body.classList.toggle('english', english);

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const original = node.nodeValue;
      const trimmed = original.trim();
      if (Object.prototype.hasOwnProperty.call(map, trimmed)) {
        node.nodeValue = original.replace(trimmed, map[trimmed]);
      }
    }

    const titleMap = english ? titles : reverseTitles;
    if (titleMap[document.title]) document.title = titleMap[document.title];
    document.querySelectorAll('.lang').forEach(link => {
      link.textContent = english ? 'AR' : 'EN';
      link.setAttribute('aria-label', english ? 'Switch to Arabic' : 'Switch to English');
    });
    current = lang;
    try { localStorage.setItem('enteshar-language', lang); } catch (_) {}
  }

  window.toggleLang = function(event) {
    if (event) event.preventDefault();
    setLanguage(current === 'en' ? 'ar' : 'en');
  };

  function init() {
    document.querySelectorAll('.lang').forEach(link => {
      link.removeAttribute('onclick');
      link.addEventListener('click', window.toggleLang);
    });
    let saved = 'ar';
    try { saved = localStorage.getItem('enteshar-language') || 'ar'; } catch (_) {}
    setLanguage(saved);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
