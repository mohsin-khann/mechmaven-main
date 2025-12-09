import "@fortawesome/fontawesome-svg-core/styles.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

import Header from "../components/header";
import NavBar from "../components/Nav-bar/index";
import Footer from "../components/footer";
import "../style/style.css";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Header />
      <NavBar />
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
