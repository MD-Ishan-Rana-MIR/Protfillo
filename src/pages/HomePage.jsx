import React from 'react'
import Layout from '../component/layout/Layout'
import Home from '../component/Home'
import About from '../component/About'

const HomePage = () => {
  return (
    <div>
        <Layout>
          <Home/>
          <About/>
        </Layout>
    </div>
  )
}

export default HomePage
