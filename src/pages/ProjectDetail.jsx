import { useParams } from 'react-router-dom'

function ProjectDetail() {
  const { slug } = useParams()

  return (
    <div className="pt-24 px-6 max-w-4xl mx-auto">
      <h1 className="text-gradient text-3xl font-bold">Project: {slug}</h1>
      <p className="text-text-secondary mt-2">Case study content coming once we wire up the API call.</p>
    </div>
  )
}

export default ProjectDetail