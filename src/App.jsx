import './App.css'
import Appointment from './components/appointment/Appointment'
import Branch from './components/branch/Branch'
import Carousel from './components/carousel/Carousel'
import Counter from './components/counter/Counter'
import Footer from './components/footer/Footer'
import Header from './components/header/Header'
import Health from './components/healthService/Health'
import Main from './components/main/Main'
import Recommend from './components/recommend/Recommend'
import Special from './components/specialities/Special'
import Schedule from './components/timetable/Schedule'

function App() {
  return (
    <>
      <Header/>
      <Main/>
      <Special/>
      <Appointment/>
      <Schedule/>
      <Branch/>
      <Recommend/>
      <Counter/>
      <Health/>
      <Carousel/>
      <Footer/>
    </>
  )
}

export default App

