import { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import type  { Technology } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechCard from './components/TechCard';
import StackSidebar from './components/StackSidebar';
import Footer from './components/Footer';

function App() {
  const [technologies, setTechnologies] = useState<Technology[]>([]);
  const [selectedStack, setSelectedStack] = useState<Technology[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTechnologies = async () => {
      try {
        setLoading(true);
        const response = await fetch('/technologies.json');
        const data: Technology[] = await response.json();
        setTechnologies(data);
      } catch (error) {
        console.error('Failed to load technologies:', error);
        toast.error('Failed to load technologies data!');
      } finally {
        setLoading(false);
      }
    };

    fetchTechnologies();
  }, []);

  const handleAddToStack = (tech: Technology) => {
    const isAlreadyAdded = selectedStack.some((item) => item.id === tech.id);

    if (isAlreadyAdded) {
      toast.warning(`${tech.name} is already in your stack!`);
      return;
    }

    setSelectedStack((prev) => [...prev, tech]);
    toast.success(`${tech.name} added to your stack!`);
  };

  const handleRemoveItem = (id: string) => {
    const removedTech = selectedStack.find((item) => item.id === id);
    setSelectedStack((prev) => prev.filter((item) => item.id !== id));
    if (removedTech) {
      toast.info(`${removedTech.name} removed from your stack.`);
    }
  };

  const handleRemoveAll = () => {
    setSelectedStack([]);
    toast.error('All technologies cleared from your stack!');
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 flex flex-col font-sans">
      <ToastContainer position="top-right" autoClose={2500} />
      
      {/* Sticky Navbar */}
      <Navbar />

      {/* Hero / Banner */}
      <Hero />

      {/* Main Content: Technologies Grid + Sidebar */}
      <main id="technologies" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full">
        {/* Section Title */}
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Explore the <span className="brand-gradient-text">Technologies</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Pick one technology per category to build your ideal stack.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-medium text-gray-500 mt-3">
              Loading technologies...
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 9 Columns: 3-Column Tech Card Grid */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {technologies.map((tech) => (
                <TechCard
                  key={tech.id}
                  tech={tech}
                  isAdded={selectedStack.some((item) => item.id === tech.id)}
                  onAddToStack={handleAddToStack}
                />
              ))}
            </div>

            {/* Right 3 Columns: Your Stack Sidebar */}
            <div className="lg:col-span-3">
              <StackSidebar
                selectedStack={selectedStack}
                onRemoveItem={handleRemoveItem}
                onRemoveAll={handleRemoveAll}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;