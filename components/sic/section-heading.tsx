import type {ReactNode} from 'react';
export default function SectionHeading({index,eyebrow,title,children}:{index:string;eyebrow:string;title:ReactNode;children?:ReactNode}){return <div className="section-heading"><span className="eyebrow"><span dir="ltr">{index}</span><span className="eyebrow-line"/>{eyebrow}</span><h2>{title}</h2>{children&&<p>{children}</p>}</div>}
