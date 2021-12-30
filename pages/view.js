import Footer from '../src/components/common/Footer/index'
import Navbar from '../src/components/common/Navbar'
import ViewComp from '../src/components/View'

export default function Home() {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <Navbar />
      <ViewComp/>
      <Footer />
    </div>
  )
}