import React from 'react'
import Section01 from './components/Section 01/Section01'

function App() {

  const usersData = [
    {
      index: 1,
      introduction: "Innovative digital solutions transforming the way businesses connect with their audience through cutting-edge technology and creative strategies.",
      isSatisfied: "Satisfied",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80"
    },
    {
      index: 2,
      introduction: "Strategic marketing campaigns designed to maximize reach and engagement while delivering measurable results for modern enterprises.",
      isSatisfied: "Engaged",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
    },
    {
      index: 3,
      introduction: "Data-driven insights powering intelligent decision-making and fostering sustainable growth in competitive market landscapes.",
      isSatisfied: "Excited",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80"
    },
    {
      index: 4,
      introduction: "Seamless user experiences crafted with precision, combining aesthetics and functionality to delight customers at every touchpoint.",
      isSatisfied: "Delighted",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
    },
    {
      index: 5,
      introduction: "Collaborative partnerships building tomorrow's success stories through innovation, dedication, and shared vision for excellence.",
      isSatisfied: "Inspired",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80"
    },
    {
      index: 6,
      introduction: "Empowering teams with advanced tools and methodologies to achieve unprecedented productivity and operational efficiency.",
      isSatisfied: "Thrilled",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80"
    }
  ];

  return (
    <div className='h-screen w-full'>
      <Section01 usersData={usersData} />
    </div>
  )
}

export default App
