// Turns the phone number inside a line of text into a tap to call link. Use with set:html.
const TEL = "1300 157 882";
export const telLink = (text: string): string => telLinkHtml(text.replace(/&/g, "&amp;").replace(/</g, "&lt;"));

// Same, for text that is already HTML with no phone link in it.
export const telLinkHtml = (html: string): string =>
  html.replaceAll(TEL, `<a href="tel:1300157882" class="underline font-semibold whitespace-nowrap">${TEL}</a>`);
