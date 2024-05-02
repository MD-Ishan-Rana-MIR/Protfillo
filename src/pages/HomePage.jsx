import React from 'react'
import Layout from '../component/layout/Layout'
import Home from '../component/Home'
import About from '../component/About'
import Skill from '../component/Skill'
import Service from '../component/Service'

const HomePage = () => {
  return (
    <div>
        <Layout>
          <Home/>
          <About/>
          <Skill/>
          <Service/>
        </Layout>
    </div>
  )
}

export default HomePage
