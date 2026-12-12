import{a as e,f as t,i as n,o as r}from"./index-DIuSazA3.js";var i=[],a=[],o=[],s=[],c=[],l=[`Marine`,`Megafauna`,`Birds`,`Herpetology`,`Botany`,`Ecology`],u={staleTime:300*1e3,gcTime:1800*1e3,retry:1,refetchOnWindowFocus:!1};function d(e,t){return Array.isArray(e)&&e.length>0?e:t}var f=`*[_type == "research"] | order(coalesce(date, _createdAt) desc){
  "id": _id,
  title,
  author,
  "date": coalesce(date, _createdAt),
  topic,
  excerpt,
  paperUrl
}`;function p(){return d(t({queryKey:[`sanity`,`research`],queryFn:async()=>await e.fetch(f)??[],enabled:n,...u}).data,i)}var m=`*[_type == "story"] | order(_createdAt desc){
  "id": _id,
  title,
  author,
  role,
  excerpt
}`;function h(){return d(t({queryKey:[`sanity`,`stories`],queryFn:async()=>await e.fetch(m)??[],enabled:n,...u}).data,a)}var g=`*[_type == "galleryEntry"] | order(coalesce(date, _createdAt) desc){
  "id": _id,
  species,
  location,
  "date": coalesce(date, _createdAt),
  photographer,
  colorSeed,
  image
}`,_=`hsl(140 30% 40%)`;function v(){return d(t({queryKey:[`sanity`,`gallery`],queryFn:async()=>(await e.fetch(g)??[]).map(e=>({id:e.id,species:e.species,location:e.location,date:e.date,photographer:e.photographer,colorSeed:e.colorSeed??_,imageUrl:e.image?r(e.image)??void 0:void 0})),enabled:n,...u}).data,o)}var y=`*[_type == "project"] | order(_createdAt desc){
  "id": _id,
  title,
  status,
  description
}`;function b(){return d(t({queryKey:[`sanity`,`projects`],queryFn:async()=>await e.fetch(y)??[],enabled:n,...u}).data,s)}var x=`*[_type == "founder"] | order(coalesce(order, 999) asc, _createdAt asc){
  "id": _id,
  name,
  title,
  bio,
  image
}`;function S(){return d(t({queryKey:[`sanity`,`founders`],queryFn:async()=>(await e.fetch(x)??[]).map(e=>({id:e.id,name:e.name,title:e.title,bio:e.bio,imageUrl:e.image?r(e.image)??void 0:void 0})),enabled:n,...u}).data,c)}export{h as a,p as i,v as n,l as o,b as r,S as t};