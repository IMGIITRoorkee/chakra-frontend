import Head from 'next/head'
import Image from 'next/image'
import Navbar from '../src/components/common/Navbar/navbar'
import styles from '../styles/Home.module.css'
import Footer from '../src/components/common/Footer/index'
import Sidebar from '../src/components/common/Sidebar/index'

export default function Home() {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <Navbar/>
      <Footer />
      <Sidebar />
    </div>
  )
}