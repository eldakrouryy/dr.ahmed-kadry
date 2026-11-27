// ============================================================
//  إعدادات الموقع — كل ما عليه TODO يُستبدل قبل النشر
// ============================================================
export const SITE = {
  domain: "https://www.drahmedkadry.com", // TODO الدومين النهائي

  nameAr: "د. أحمد قدري المحجوب",
  shortAr: "د. أحمد قدري",
  nameEn: "Dr. Ahmed Kadry",
  titleAr: "أخصائي تقويم الأسنان",

  whatsapp: "", // TODO رقم واتساب دولي بدون + (مثال 2010xxxxxxxx) — فارغ = يفتح واتساب بدون مستلم
  phone: "", // TODO رقم الاتصال مثل +2010xxxxxxxx
  phoneDisplay: "", // TODO مثل +20 10 xxxx xxxx

  addressAr: "المهندسين، الجيزة — القاهرة",
  streetAr: "", // TODO الشارع ورقم العقار والدور
  mapUrl: "", // TODO رابط جوجل ماب
  mapEmbed: "", // TODO رابط التضمين (src) من Google Maps → Share → Embed
  geo: null, // TODO اختياري { lat, lng }
  hoursAr: "", // TODO مثل "السبت – الخميس · 4 م – 10 م"

  facebook: "", // TODO
  instagram: "", // TODO
  tiktok: "", // TODO

  // بيانات الدكتور — تظهر فقط عند ملئها (TODO)
  doctor: {
    yearsExperience: "", // مثال: "10+"
    casesTreated: "", // مثال: "800+"
    university: "", // مثال: "بكالوريوس طب الأسنان — جامعة القاهرة"
    postgrad: "", // مثال: "ماجستير تقويم الأسنان — ..."
    memberships: [], // مثال: ["الجمعية المصرية لتقويم الأسنان"]
    morth: "في مسار عضوية التقويم — اجتاز الجزء A من امتحان MOrth", // صياغة دقيقة
  },
};

export const wa = (text = "مرحبًا د. أحمد، أرغب في حجز استشارة تقويم أسنان.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const TODO = () => [
  !SITE.whatsapp && "whatsapp (رقم واتساب)",
  !SITE.phone && "phone (رقم الاتصال)",
  !SITE.hoursAr && "hoursAr (مواعيد العمل)",
  !SITE.mapEmbed && !SITE.mapUrl && "mapUrl / mapEmbed (خريطة جوجل)",
  !SITE.facebook && "facebook (صفحة فيسبوك)",
  !SITE.streetAr && "streetAr (العنوان التفصيلي)",
].filter(Boolean);
