import React from 'react'
import Layout from '../component/layout/Layout'
import Home from '../component/Home'
import About from '../component/About'
import Skill from '../component/Skill'

const HomePage = () => {
  return (
    <div>
        <Layout>
          <Home/>
          <About/>
          <Skill/>
        </Layout>
    </div>
  )
}

export default HomePage
