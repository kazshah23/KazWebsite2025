export default function SimplePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 text-white">
      <div className="container mx-auto px-6 py-20">
        <h1 className="text-6xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-400">
          Kazmain Shah
        </h1>
        
        <p className="text-2xl mb-8">Full-Stack Developer | Data Science Enthusiast</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white/10 backdrop-blur-lg rounded-lg">
            <h2 className="text-xl font-bold mb-4">Education</h2>
            <p>UIUC - Computer Science + Economics</p>
            <p>GPA: 3.65</p>
          </div>
          
          <div className="p-6 bg-white/10 backdrop-blur-lg rounded-lg">
            <h2 className="text-xl font-bold mb-4">Experience</h2>
            <p>Medline Industries - Software Developer</p>
            <p>UIUC ATLAS - Web Developer</p>
          </div>
          
          <div className="p-6 bg-white/10 backdrop-blur-lg rounded-lg">
            <h2 className="text-xl font-bold mb-4">Skills</h2>
            <p>React, Next.js, Python, Java</p>
            <p>MongoDB, AWS, Docker</p>
          </div>
        </div>
        
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6">Featured Projects</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white/10 backdrop-blur-lg rounded-lg hover:bg-white/20 transition-all">
              <h3 className="text-xl font-bold mb-2">AI-Powered E-Commerce</h3>
              <p>AI-driven automation pipeline with DALL-E integration</p>
            </div>
            
            <div className="p-6 bg-white/10 backdrop-blur-lg rounded-lg hover:bg-white/20 transition-all">
              <h3 className="text-xl font-bold mb-2">Openflights Data Analysis</h3>
              <p>Graph algorithms for route optimization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}