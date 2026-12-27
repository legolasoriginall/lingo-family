/** تبدیل عدد انگلیسی به ارقام فارسی — ماژول برگه (بدون وابستگی) تا حلقهٔ ایمپورت نسازد. */
export const faNum = (n: number): string => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
