export const siteName='CLAUDE CODE TERMUX';
export const siteUrl='https://shalimoosavi.github.io';
export const basePath='/CLAUDE-TERMUX';
export const googleSiteVerification='RhRpM-kPpzv-uHKu5XET8z_0lpO1PIuzYQjgypyHrho';
export function sitePath(path='/'){
  const clean=String(path).replaceAll(basePath,'').split('/').filter(Boolean).join('/');
  if(!clean)return basePath+'/';
  return basePath+'/'+clean+(clean.includes('.')?'':'/');
}
