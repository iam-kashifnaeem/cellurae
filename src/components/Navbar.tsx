import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoAsset from "@/assets/cellurae-logo.png.asset.json";
const navItems = [
 {label:"Home",path:"/",children:[]},
 {label:"Services",path:"/services",children:[
  {label:"Drug & Alcohol Testing",path:"/services/drug-alcohol-testing"},
  {label:"Lab & Mobile Services",path:"/services/lab-mobile-services"},
  {label:"DNA Testing",path:"/services/dna-testing"},
  {label:"Fingerprinting & Background Screening",path:"/services/fingerprinting-background-screening"},
  {label:"Specialty Testing",path:"/services/specialty-testing"},
  {label:"Weight Management & Wellness",path:"/wellness"},
 ]},
 {label:"Employers",path:"/employers",children:[
  {label:"Transportation & DOT",path:"/industries/transportation"},
  {label:"Healthcare & Staffing",path:"/industries/healthcare-staffing"},
  {label:"Construction",path:"/industries/construction"},
  {label:"Logistics & Fleet",path:"/industries/logistics"},
  {label:"Small Business",path:"/industries/small-business"},
  {label:"Government Agencies",path:"/industries/government"},
  {label:"Laboratories & TPAs",path:"/partners/laboratories"},
 ]},
 {label:"Government",path:"/government",children:[]},
 {label:"Wellness",path:"/wellness",children:[{label:"Weight Management",path:"/wellness/weight-management"},{label:"Nutrition & Lifestyle",path:"/wellness/nutrition-lifestyle"},{label:"Integrative Wellness",path:"/wellness/integrative-wellness"},{label:"Wellness Resources",path:"/resources"}]},
 {label:"About Us",path:"/about",children:[{label:"Our Company",path:"/about"},{label:"Our Ecosystem",path:"/ecosystem"},{label:"Service Location",path:"/location"},{label:"FAQ",path:"/resources/faq"}]},
 {label:"Contact",path:"/contact",children:[]},
];
export default function Navbar(){const [open,setOpen]=useState(false);const [group,setGroup]=useState<string|null>(null);const {pathname}=useLocation();const isHome=pathname==="/";const logoSrc=logoAsset.url;const logoClass=isHome?"h-[108px] sm:h-[132px] md:h-[152px] w-auto max-w-[280px] object-contain":"h-[72px] sm:h-[88px] md:h-[104px] w-auto max-w-[220px] object-contain";return <nav aria-label="Main navigation" className="fixed inset-x-0 top-0 z-50 bg-header border-b border-border shadow-soft"><div className={`max-w-[1440px] mx-auto px-4 sm:px-6 ${isHome?"h-[114px] sm:h-[138px] md:h-[158px]":"h-20 sm:h-24 md:h-28"} flex items-center gap-5 justify-between`}><Link to="/" className="shrink-0"><img src={logoSrc} alt="CelluRae — Precision Health. Elevated Living." className={logoClass}/></Link><div className="hidden xl:flex items-center gap-4">{navItems.map(item=><div key={item.label} className="relative group"><Link to={item.path} className={`inline-flex items-center gap-1 py-4 text-xs font-medium ${pathname===item.path ? "text-primary" : "text-foreground"}`}>{item.label}{item.children.length>0&&<ChevronDown size={12}/>}</Link>{item.children.length>0&&<div className="absolute top-full left-0 min-w-64 bg-header border border-border rounded-lg shadow-soft py-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">{item.children.map(c=><Link key={c.label} to={c.path} className="block px-4 py-3 text-sm text-foreground hover:bg-secondary">{c.label}</Link>)}</div>}</div>)}</div><div className="hidden xl:flex gap-2"><Button asChild size="sm"><Link to="/book" id="cta-nav-book" aria-label="Book an appointment">Book Appointment</Link></Button><Button variant="outline" asChild size="sm"><Link to="/employers#inquiry">Business Accounts</Link></Button></div><Button variant="ghost" size="icon" className="xl:hidden" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</Button></div>{open&&<div className={`xl:hidden ${isHome?"max-h-[calc(100dvh-114px)]":"max-h-[calc(100dvh-80px)]"} overflow-y-auto bg-header px-5 pb-7 border-t`}><div className="flex flex-wrap gap-3 py-5"><Button asChild><Link onClick={()=>setOpen(false)} to="/book">Book Appointment</Link></Button><Button asChild variant="outline"><Link onClick={()=>setOpen(false)} to="/employers#inquiry">Business Accounts</Link></Button><Button asChild variant="outline"><a href="tel:+14043483658"><Phone/>Call</a></Button></div>{navItems.map(item=><div key={item.label} className="border-b border-border"><div className="flex items-center justify-between"><Link to={item.path} onClick={()=>setOpen(false)} className="py-4 text-base font-medium">{item.label}</Link>{item.children.length>0&&<Button variant="ghost" size="icon" aria-label={`Toggle ${item.label} submenu`} aria-expanded={group===item.label} onClick={()=>setGroup(group===item.label?null:item.label)}><ChevronDown className={group===item.label?"rotate-180":""}/></Button>}</div>{group===item.label&&<div className="pl-4 pb-4">{item.children.map(c=><Link key={c.label} to={c.path} onClick={()=>setOpen(false)} className="block py-3 text-base text-muted-foreground">{c.label}</Link>)}</div>}</div>)}</div>}</nav>}
