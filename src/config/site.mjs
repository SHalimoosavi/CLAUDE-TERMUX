export const siteName = 'CLAUDE CODE TERMUX';
export const siteUrl = 'https://shalimoosavi.github.io';
export const basePath = '/CLAUDE-TERMUX';
export function sitePath(path = '/') {
 const clean = String(path).replace(basePath, '').replace(/^\/+|\/+$/g, '');
 return clean ? basePath + '/' + clean + '/' : basePath + '/';
}