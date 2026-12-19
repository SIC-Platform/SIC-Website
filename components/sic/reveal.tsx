'use client';
import {useEffect} from 'react';
export default function Reveal(){useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:0.08});const elements=document.querySelectorAll('.reveal');elements.forEach(e=>{if(e.getBoundingClientRect().top>window.innerHeight)e.classList.add('will-reveal');observer.observe(e)});return()=>observer.disconnect()},[]);return null}
