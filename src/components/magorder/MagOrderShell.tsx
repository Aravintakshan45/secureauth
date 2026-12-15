"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import LogoutButton from "@/components/LogoutButton";

const nav = [
  {label:"Vue d’ensemble",href:"/dashboard",icon:"⌂"},
  {label:"Catalogue",href:"/catalogue",icon:"▦"},
  {label:"Commandes",href:"/orders",icon:"▤"},
  {label:"Préparation",href:"/preparation",icon:"✓"},
  {label:"Stock",href:"/stock",icon:"◫"},
  {label:"Chantiers",href:"/sites",icon:"⌖"},
  {label:"Utilisateurs",href:"/users",icon:"♙"},
  {label:"Réapprovisionnement",href:"/restocking",icon:"↗"},
  {label:"Documents & QR",href:"/documents",icon:"▧"},
  {label:"Exports",href:"/exports",icon:"⇩"},
];
export default function MagOrderShell({children}:{children:React.ReactNode}){
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <div className="mo-app"><aside className={"mo-sidebar "+(open?"is-open":"")}><div className="mo-brand"><div className="mo-brand-mark">M</div><div><b>DELAMOTTE</b><small>MAGORDER</small></div></div><div className="mo-side-label">ESPACE MAGASIN</div><nav>{nav.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)} className={"mo-nav-link "+(path===n.href?"active":"")}><span>{n.icon}</span>{n.label}</Link>)}</nav><div className="mo-sidebar-bottom"><div className="mo-sidebar-user"><div className="mo-avatar">DM</div><div><b>Espace interne</b><small>Session sécurisée</small></div></div><LogoutButton/></div></aside>{open&&<button className="mo-mobile-scrim" onClick={()=>setOpen(false)} aria-label="Fermer le menu"/>}<main className="mo-main"><header className="mo-topbar"><button className="mo-menu-toggle" onClick={()=>setOpen(!open)} aria-label="Ouvrir le menu">☰</button><div className="mo-breadcrumb">DELAMOTTE <span>/</span> MAGORDER</div><div className="mo-top-right"><span className="mo-secure"><i/> Accès privé</span><span className="mo-top-avatar">DM</span></div></header>{children}<footer className="mo-footer">DELAMOTTE · MagOrder <span>Application interne · Démonstration</span></footer></main></div>
}
