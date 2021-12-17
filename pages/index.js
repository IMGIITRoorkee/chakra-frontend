import Head from 'next/head'
import Image from 'next/image'
import Navbar from '../src/components/common/Navbar/navbar'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Navbar/>
    </div>
  )
}