import Layout from '../component/layout/Layout'
import Home from '../component/Home'
import About from '../component/About'
import Skill from '../component/Skill'
import Service from '../component/Service'
import ResponsiveData from '../component/ResponsiveData'
import Project from "../component/Project";
import Review from '../component/Review'

const HomePage = () => {
  return (
    <div>
        <Layout>
          <ResponsiveData/>
          <Home/>
          <About/>
          <Skill/>
          <Service/>
          <Project/>
          <Review/>
        </Layout>
    </div>
  )
}

export default HomePage
