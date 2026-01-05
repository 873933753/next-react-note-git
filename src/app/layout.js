import './style.css'
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar'
// import SignIn from '@/components/SignIn';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getMessages } from 'next-intl/server';

export default async function RootLayout({
  children
}) {
  const locale = await getLocale()
  const messages = await getMessages()
  // console.log('locale---',locale)
  // console.log('messages--',messages)
  return (
    <html lang={locale} style={{overflowY:'hidden'}}>
      <body>
        next-postgres
        {/* <SignIn /> */}
         <NextIntlClientProvider messages={messages}>
          <div className="container">
            <Header />
            <div className="main">
              <Sidebar />
              <section className="col note-viewer">{children}</section>
            </div>
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
