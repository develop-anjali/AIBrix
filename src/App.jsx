import './App.css'
import { GridScan } from './blocks/GridScan'
import Cards from './components/Cards'
import Footer from './components/Footer'
import Home from './components/Home'
import Work from './components/Work'

function App() {

  return (
    <>
      <div style={{ width: '100%', height: '100%', position: 'fixed', top: '0', left: '0', zIndex: '-1' }}>
        <GridScan
          sensitivity={0.6}
          lineThickness={1.5}
          // linesColor="#392e4e"
          linesColor="#ffff"
          gridScale={0.12}
          // scanColor="#FF9FFC"
          scanColor="#b19fff"
          scanOpacity={0.3}
          enablePost
          bloomIntensity={0.8}
          chromaticAberration={0.001}
          noiseIntensity={0.008}
        />
      </div>
      <Home />
      <Work />
      <Cards />
      <Footer />
    </>
  )
}

export default App
