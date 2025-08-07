export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl font-bold text-white mb-8">Tailwind CSS Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-yellow-500 rounded-full mb-4"></div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Card 1</h2>
            <p className="text-gray-600">This is a test card with Tailwind styling.</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full mb-4"></div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Card 2</h2>
            <p className="text-gray-600">Another card to test the grid layout.</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-red-500 rounded-full mb-4"></div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Card 3</h2>
            <p className="text-gray-600">Third card with gradient colors.</p>
          </div>
        </div>
        
        <div className="mt-8 p-6 bg-white/10 backdrop-blur-lg rounded-lg">
          <p className="text-white text-lg">
            If you can see this styled content with colors and layout, Tailwind CSS is working correctly!
          </p>
        </div>
      </div>
    </div>
  );
}