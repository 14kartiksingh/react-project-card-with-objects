import React from 'react'
import { Bookmark } from 'lucide-react';
import '/src/App.css'
import Card from './card';
// import app from '/app.jsx'

const jobs = [
  {
    id: 1,
    company: "Amazon",
    posted: "5 days ago",
    role: "Senior UI/UX Designer",
    type: "Part-Time",
    level: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India",
    logo: "https://1000logos.net/amazon-logo/"
  },
  {
    id: 2,
    company: "Google",
    posted: "2 days ago",
    role: "Frontend Engineer",
    type: "Full-Time",
    level: "Mid Level",
    salary: "$140/hr",
    location: "Bangalore, India",
    logo: "https://www.wired.com/2015/09/googles-new-logo-trying-really-hard-look-friendly/"
  },
  {
    id: 3,
    company: "Meta",
    posted: "1 week ago",
    role: "React Developer",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$150/hr",
    location: "Hyderabad, India",
    logo: "https://logo.clearbit.com/meta.com"
  },
  {
    id: 4,
    company: "Apple",
    posted: "3 days ago",
    role: "Product Designer",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$160/hr",
    location: "Delhi, India",
    logo: "https://logo.clearbit.com/apple.com"
  },
  {
    id: 5,
    company: "Netflix",
    posted: "4 days ago",
    role: "UI Designer",
    type: "Remote",
    level: "Mid Level",
    salary: "$130/hr",
    location: "Remote",
    logo: "https://logo.clearbit.com/netflix.com"
  },
  {
    id: 6,
    company: "Microsoft",
    posted: "6 days ago",
    role: "Software Engineer",
    type: "Full-Time",
    level: "Junior Level",
    salary: "$110/hr",
    location: "Noida, India",
    logo: "https://logo.clearbit.com/microsoft.com"
  },
  {
    id: 7,
    company: "Adobe",
    posted: "1 day ago",
    role: "UX Researcher",
    type: "Remote",
    level: "Senior Level",
    salary: "$125/hr",
    location: "Remote",
    logo: "https://logo.clearbit.com/adobe.com"
  },
  {
    id: 8,
    company: "Uber",
    posted: "3 days ago",
    role: "Mobile App Developer",
    type: "Full-Time",
    level: "Mid Level",
    salary: "$115/hr",
    location: "Pune, India",
    logo: "https://logo.clearbit.com/uber.com"
  },
  {
    id: 9,
    company: "Airbnb",
    posted: "2 weeks ago",
    role: "Product Manager",
    type: "Full-Time",
    level: "Senior Level",
    salary: "$145/hr",
    location: "Remote",
    logo: "https://logo.clearbit.com/airbnb.com"
  },
  {
    id: 10,
    company: "Tesla",
    posted: "5 days ago",
    role: "Frontend Developer",
    type: "Contract",
    level: "Mid Level",
    salary: "$135/hr",
    location: "Bangalore, India",
    logo: "https://logo.clearbit.com/tesla.com"
  }
];
function App() {
  return (
    <div className="parent">
      {jobs.map(function(elem,idx){
        return <div key={idx}>
          <Card company = {elem.company} posted = {elem.posted} role = {elem.role} type = {elem.type} level = {elem.level} salary = {elem.salary} location = {elem.location} logo = {elem.logo} />
        </div>
      })}
    </div>
  )
}

export default App
