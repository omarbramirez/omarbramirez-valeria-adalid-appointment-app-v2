
import Head from "next/head";
// import Script from "next/script";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Content from "./components/Content";
import Popup from "./components/ui/Popup";


export default function Home() {
  

  return (
    <>
    <Navbar/>
      {/* <Head>
        <title>Agenda tu consulta</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lobster+Two&family=Montserrat:wght@300&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head> */}

      {/* <Script
        src="https://www.google.com/recaptcha/api.js?render=6LfN_nwhAAAAABJrm4Y_-dUPfK9ZM1_JKhCFpByK"
        strategy="lazyOnload"
      /> */}

        {/* <Popup/> */}
        <Content/>
        <Footer/>
        </>
  );
}
