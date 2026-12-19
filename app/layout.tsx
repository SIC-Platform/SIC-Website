import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'SIC | Student Interest Clubs',description:'استكشف أندية الاهتمامات الطلابية، وتعرّف على مسارات الطب والجراحة وطب الأطفال والنساء والولادة والفرق المساندة.',icons:{icon:'/sic-logo.png'},robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="ar" dir="rtl"><body>{children}</body></html>}
