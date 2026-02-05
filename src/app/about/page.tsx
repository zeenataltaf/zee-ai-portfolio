import Image from "next/image"

export default function About() {
  return (
    <div className="container mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-green-800">About Me</h1>
      <div className="flex items-start mb-8">
        <div className="w-1/3 pr-4">
          <Image
            src="/zeenatimage1.jpeg"
            alt="Profile Picture"
            width={300}
            height={400}
            priority
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="w-2/3">
          <p className="text-lg mb-4">
            I’m a Generative AI Engineer who enjoys building smart AI systems. I work with machine learning, deep learning, and NLP to create useful AI solutions.
         </p>   
        <p className="text-lg mb-4">My experience includes working on projects involving:</p>
          <ul className="list-disc list-inside mb-4">
            <li>8n8 workflow automation</li>
            <li>gpts and chatbots</li>
            <li>generative and predictive AI</li>
            <li>frontend development</li>
            <li>Reinforcement Learning</li>
          </ul>
          <p className="text-lg">
            I'm always excited to take on new challenges and collaborate on innovative AI projects. Feel free to explore
            my portfolio and get in touch if you'd like to work together!
          </p>
        </div>
      </div>
    </div>
  )
}
