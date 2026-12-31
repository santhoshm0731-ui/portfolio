import React from 'react'
import {renderToStaticMarkup, renderToString} from 'react-dom/server'
import Root from './main'
import {StudyPage} from './Work'
import {git, linked, projects, skills} from './content'

const base = 'https://santhosh-portfolio.amplify.app/'
const image = new URL('social-preview.jpg', base).href
const imageAlt = 'Santhosh M, Python Full Stack Developer in Bengaluru, India'
const pageUrl = project => new URL(project ? project.id + '.html' : '', base).href
const site = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Santhosh M',
  alternateName: 'Santhosh',
  url: base,
}

function StructuredData({data}) {
  const json = JSON.stringify(data).replaceAll('<', '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html: json}}/>
}

function Metadata({project}) {
  const title = project ? project.title + ' | ' + site.name : site.name + ' | Python Full Stack Developer in Bengaluru'
  const description = project?.description ?? 'Santhosh M is a Python full stack developer in Bengaluru. Explore his Django and React projects and his work on payments at KUVI Networks.'
  const url = pageUrl(project)
  const person = {
    '@type': 'Person',
    name: site.name,
    givenName: 'Santhosh',
    url: base,
    image: new URL('me.webp', base).href,
    jobTitle: 'Python Full Stack Developer',
    homeLocation: {'@type': 'City', name: 'Bengaluru'},
    sameAs: [git, linked],
    knowsAbout: skills.flatMap(skill => skill.tools),
  }
  const schema = {
    '@context': 'https://schema.org',
    '@type': project ? 'Article' : 'ProfilePage',
    name: title,
    description, url, image,
    ...(project ? {headline: project.title, author: person} : {mainEntity: person}),
  }
  return <>
    <title>{title}</title>
    {!project && <meta name="google-site-verification" content="-nGDCrf4dOfcYTUiprUQ3ZsUTX5JbNSl6S2kA8blDVI" />}
    <meta name="description" content={description}/>
    <meta name="author" content={person.name}/>
    <meta property="og:type" content={project ? 'article' : 'website'}/>
    <meta property="og:site_name" content={site.name}/>
    <meta property="og:title" content={title}/>
    <meta property="og:description" content={description}/>
    <meta name="twitter:card" content="summary_large_image"/>
    <meta name="twitter:title" content={title}/>
    <meta name="twitter:description" content={description}/>
    <link rel="canonical" href={url}/>
    <meta property="og:url" content={url}/>
    <meta property="og:image" content={image}/>
    <meta property="og:image:type" content="image/jpeg"/>
    <meta property="og:image:width" content="1200"/>
    <meta property="og:image:height" content="630"/>
    <meta property="og:image:alt" content={imageAlt}/>
    <meta name="twitter:image" content={image}/>
    <meta name="twitter:image:alt" content={imageAlt}/>
    {!project && <link rel="preload" as="image" href="./me.webp" fetchPriority="high"/>}
    <StructuredData data={schema}/>
    {!project && <StructuredData data={site}/>}
  </>
}

export function renderPage(template, fileName) {
  const project = projects.find(item => item.id + '.html' === fileName)
  const head = renderToStaticMarkup(<Metadata project={project}/>)
  const body = renderToString(project ? <StudyPage project={project}/> : <Root/>)
  return template.replace('<!--metadata-->', () => head).replace('<!--content-->', () => body)
}

export function renderSite(template) {
  const files = {'index.html': renderPage(template, 'index.html')}
  // Standalone articles use the extracted stylesheet and need no React bundle.
  const article = template.replace(/<script type="module"[^>]*><\/script>/, '')
  for (const project of projects) {
    const name = project.id + '.html'
    files[name] = renderPage(article, name)
  }
  files['robots.txt'] = 'User-agent: *\nAllow: /\nSitemap: ' + base + 'sitemap.xml\n'
  const entries = [null, ...projects].map(project => '  <url><loc>' + pageUrl(project) + '</loc></url>')
  files['sitemap.xml'] = ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n')
  return files
}
