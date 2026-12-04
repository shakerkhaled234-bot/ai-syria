import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import createMDX from "@next/mdx";

// يربط next-intl بملف إعدادات الطلب (src/i18n/request.ts)
const withNextIntl = createNextIntlPlugin();

// بيخلي ملفات .mdx تنستورد كأنها كومبوننتات React (مقالات الخرافات وسياسة الخصوصية)
const withMDX = createMDX();

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(withMDX(nextConfig));
