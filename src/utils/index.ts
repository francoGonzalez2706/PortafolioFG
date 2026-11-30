import type { Lang } from "@i18n/types";

/** Downloads the ATS-friendly CV (built by cv/build.sh) in the given language. */
export const downloadCV = (lang: Lang) => {
  const fileName = `Franco_Gonzalez_CV_${lang.toUpperCase()}.pdf`;
  const link = document.createElement("a");
  link.href = `${import.meta.env.BASE_URL}cv/${fileName}`;
  link.download = fileName;
  link.click();
};
