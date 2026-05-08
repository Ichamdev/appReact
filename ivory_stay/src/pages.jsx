import Header from "./components/header/header"
import Acceuil from "./components/acceuil/acceuil"
import Body from "./components/body/body"
import Aside from "./components/aside/Aside"
import Footer from "./components/footer/Footer"



function Pages() {

    return (
        <div>
            <Header />
            <Acceuil />
            <Body />
            <Aside />
            <Footer />
        </div>
    )
}

export default Pages;