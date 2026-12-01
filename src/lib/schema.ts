import {basePath,siteUrl} from '../config/site.mjs';import {seoPages,type Breadcrumb,type PageKey} from './seo';import {showcaseProjects} from './showcase';const abs=(p:string)=>new URL(basePath+(p==='/'?'/':p),siteUrl).toString();
export const buildWebSiteSchema=()=>({'@context':'https://schema.org','@type':'WebSite','@id':abs('/#website'),url:abs('/'),name:'CLAUDE CODE TERMUX',description:'CLAUDE CODE TERMUX is an open-source toolkit for configuring, verifying and managing Claude Code workflows from Android using Termux, optional Kali NetHunter Rootless and a locally configured LLM gateway.',publisher:{'@id':abs('/#organization')}});
export const buildOrganizationSchema=()=>({'@context':'https://schema.org','@type':'Organization','@id':abs('/#organization'),name:'SAYANJALI NEXUS PRIVATE LIMITED'});
export const buildSoftwareSourceCodeSchema=()=>({'@context':'https://schema.org','@type':'SoftwareSourceCode',name:'CLAUDE CODE TERMUX',description:'CLAUDE CODE TERMUX is an open-source toolkit for configuring, verifying and managing Claude Code workflows from Android using Termux, optional Kali NetHunter Rootless and a locally configured LLM gateway.',codeRepository:'https://github.com/SHalimoosavi/Claude-Code-Termux',url:abs('/'),publisher:{'@id':abs('/#organization')}});
export const buildPersonSchema=()=>({'@context':'https://schema.org','@type':'Person',name:'Syed Ali Hasan Moosavi',jobTitle:['AI Engineer','Full-Stack Developer','Blockchain Developer','Founder and Managing Director'],worksFor:{'@type':'Organization',name:'SAYANJALI NEXUS PRIVATE LIMITED'},sameAs:['https://github.com/SHalimoosavi']});
export const buildBreadcrumbSchema=(items:readonly Breadcrumb[])=>({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x.label,item:abs(x.path)}))});
export const buildTechArticleSchema=(k:PageKey)=>({'@context':'https://schema.org','@type':'TechArticle',headline:seoPages[k].title,description:seoPages[k].description,mainEntityOfPage:abs(seoPages[k].canonicalPath),author:{'@type':'Person',name:'Syed Ali Hasan Moosavi'}});
export const buildCollectionPageSchema=(k:PageKey)=>({'@context':'https://schema.org','@type':'CollectionPage',name:'Projects, with their status stated plainly.',description:seoPages[k].description,url:abs('/showcase/'),isPartOf:{'@id':abs('/#website')}});

export const buildShowcaseItemListSchema=()=>({'@context':'https://schema.org','@type':'ItemList','@id':abs('/showcase/#projects'),name:'Selected public software projects',itemListOrder:'https://schema.org/ItemListOrderAscending',numberOfItems:showcaseProjects.length,itemListElement:showcaseProjects.map((project,index)=>({'@type':'ListItem',position:index+1,name:project.name,url:project.repository}))});

const faqContent:Partial<Record<PageKey,{question:string;answer:string}[]>>={
install:[
{question:'Can I install Claude Code natively in Termux?',answer:'That path remains UNVERIFIED and is not recommended by this project. Use the documented Kali NetHunter proot path if you choose to follow this workflow.'},
{question:'Is Kali required?',answer:'No. Termux is the primary environment; Kali NetHunter Rootless is optional. The owner-reported Claude Code path is Kali proot, while native Termux Claude Code is not validated.'},
{question:'Does this repository include FreeLLMAPI or provider credentials?',answer:'No. FreeLLMAPI is a separate upstream project that you install and configure yourself. Provider credentials and the unified client key are separate secrets.'},
{question:'Does a successful install guarantee inference?',answer:'No. Installation and local checks do not guarantee provider availability, quota, successful inference, coding suitability or broad Claude Code feature compatibility.'}
],
verify:[
{question:'Does PASS mean my full setup is production-ready?',answer:'No. PASS applies only to the named check. A valid Messages response does not prove model suitability, all Claude Code features, provider uptime or future compatibility.'},
{question:'Does HTTP 400 mean the gateway is working end to end?',answer:'No. The route-only 400 is a WARN from an intentionally invalid request when no model is configured. It does not validate the token or prove successful upstream inference.'},
{question:'Can I paste the diagnostic output into an issue?',answer:'Review it first. The scripts avoid printing credential values, but paths and environment details can still be identifying. Never share raw environment dumps, private files, tokens or request headers.'},
{question:'Do the scripts test the actual gateway listener address?',answer:'No. Diagnostics does not scan listeners or invoke ss. The effective FreeLLMAPI bind address on the owner\'s device remains UNVERIFIED; a client URL alone does not establish it.'}
],
architecture:[
{question:'Does Kali run its own kernel?',answer:'No. Kali NetHunter Rootless runs as a proot userspace and shares the Android host kernel. Its userspace, home directory and packages remain separate from Termux.'},
{question:'Is FreeLLMAPI included in this repository?',answer:'No. It is a separate upstream project that users install and configure independently. The toolkit documents the integration; it does not bundle or operate the gateway.'},
{question:'Is the gateway definitely listening on 127.0.0.1?',answer:'That has not been established on the owner\'s device. The client URL is an observed configuration value; the effective listener/bind address remains UNVERIFIED pending the device test.'},
{question:'Do Termux and Kali share installed tools or credentials?',answer:'No. They use separate userspaces, homes, package installations and credential state. Installing or configuring a tool in one does not automatically make it available in the other.'}
],
validation:[
{question:'Are these GitHub Actions results?',answer:'No. They are owner-reported device observations transcribed from the software repository\'s validation-results.md. Website CI and Lighthouse results are separate automation evidence and are not combined with these tables.'},
{question:'Does the available-model count stay fixed?',answer:'No. The recorded catalogue had 338 entries, with 104 marked available and 234 unavailable at that observation. The source explicitly says catalogue counts drift between runs.'},
{question:'Does the successful Claude Code request prove broad compatibility?',answer:'No. One request returned CLAUDE_GATEWAY_OK. It does not identify the upstream model or establish extended coding tasks, feature compatibility or behavior with other providers.'},
{question:'Is the gateway bind address confirmed?',answer:'No. The effective bind-address test is listed as UNTESTED. The recorded client URL and local gateway observation do not establish the effective listener address.'}
]
};
export const buildFAQPageSchema=(k:PageKey)=>({'@context':'https://schema.org','@type':'FAQPage',mainEntity:(faqContent[k]??[]).map(x=>({'@type':'Question',name:x.question,acceptedAnswer:{'@type':'Answer',text:x.answer}}))});

export function schemasForPage(k:PageKey){const b:Record<string,()=>Record<string,unknown>>={WebSite:buildWebSiteSchema,Organization:buildOrganizationSchema,SoftwareSourceCode:buildSoftwareSourceCodeSchema,Person:buildPersonSchema,BreadcrumbList:()=>buildBreadcrumbSchema(seoPages[k].breadcrumbs),TechArticle:()=>buildTechArticleSchema(k),CollectionPage:()=>buildCollectionPageSchema(k),FAQPage:()=>buildFAQPageSchema(k),ItemList:buildShowcaseItemListSchema};return seoPages[k].schemaTypes.map(t=>b[t]());}