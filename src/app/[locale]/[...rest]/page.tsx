import { notFound } from "next/navigation";

// أي مسار مو معروف تحت /ar أو /en بيوصل لهون، فمنعرض صفحة 404 بلغة الموقع
// (بدونها، Next بيعرض صفحة 404 الافتراضية بدون الهيدر والترجمة)
export default function CatchAll() {
  notFound();
}
