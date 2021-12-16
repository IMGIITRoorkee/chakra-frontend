import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/Home.module.css'
import Footer_ from '../src/components/common/Footer/index'
export default function Home() {
  console.log('Footer', Footer_)
  return (
    <div style={{ position: "relative", height: "100vh", width: "100vw" }}>
      <Footer_ />
    </div>
  )
}
