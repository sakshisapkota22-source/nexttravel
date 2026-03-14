import "./globals.css"
import Header from "./Header"
import Footer from "./Footer"
import CartProvider from "./CartContext"

export default function RootLayout({ children }){
  return (
    <html lang="en">
      <body className="antialiased">
        <CartProvider>
          <Header/>
          {children}
          <Footer/>
        </CartProvider>
      </body>
    </html>
  )
}