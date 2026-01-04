import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, Home, Search, PlusSquare, User, Menu, X, Github, Linkedin, Mail, Phone, MapPin, Code } from 'lucide-react';

export default function InstagramPortfolio() {
  const [activeTab, setActiveTab] = useState('posts');
  const [likedPosts, setLikedPosts] = useState<Record<number, boolean>>({});
  const [savedPosts, setSavedPosts] = useState<Record<number, boolean>>({});
  const [showStory, setShowStory] = useState(false);
  const [currentStory, setCurrentStory] = useState(0);

  const stories = [
    { id: 1, title: 'About Me', gradient: 'from-purple-500 to-pink-500' },
    { id: 2, title: 'Skills', gradient: 'from-orange-500 to-red-500' },
    { id: 3, title: 'Projects', gradient: 'from-green-500 to-teal-500' },
    { id: 4, title: 'Contact', gradient: 'from-blue-500 to-indigo-500' }
  ];

  const storyContent = [
    {
      title: 'About Me',
      content: (
        <div className="space-y-4 text-center px-6">
          <h2 className="text-3xl font-bold">Frontend Developer</h2>
          <p className="text-lg">Building responsive web applications with Next.js & React.js</p>
          <div className="flex items-center justify-center gap-2 text-sm">
            <MapPin size={16} />
            <span>Kolkata, West Bengal</span>
          </div>
          <p className="text-sm leading-relaxed">Quick learner passionate about clean, efficient code and eager to contribute to impactful tech teams.</p>
        </div>
      )
    },
    {
      title: 'Skills',
      content: (
        <div className="space-y-4 px-6">
          <h2 className="text-2xl font-bold text-center mb-6">Tech Stack</h2>
          <div className="space-y-3">
            <div className="bg-white/10 rounded-lg p-3">
              <h3 className="font-semibold mb-2">Frontend</h3>
              <p className="text-sm">React.js • Next.js • TypeScript • React Native • TanStack Query • Zustand • Redux</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <h3 className="font-semibold mb-2">Backend</h3>
              <p className="text-sm">Node.js • Express.js • RESTful APIs</p>
            </div>
            <div className="bg-white/10 rounded-lg p-3">
              <h3 className="font-semibold mb-2">Tools</h3>
              <p className="text-sm">Git • GitHub • GitLab • Postman • Firebase • Vercel</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Projects',
      content: (
        <div className="space-y-4 px-6">
          <h2 className="text-2xl font-bold text-center mb-6">Featured Projects</h2>
          <div className="space-y-4">
            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">Gecko AI Recruitment Agent</h3>
              <p className="text-sm">AI-powered recruitment platform with automated interviews & real-time scoring</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <h3 className="font-bold text-lg mb-2">ThinkFast</h3>
              <p className="text-sm">Online Exam Portal with dynamic questions & instant results</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Contact',
      content: (
        <div className="space-y-6 px-6">
          <h2 className="text-2xl font-bold text-center mb-6">Let's Connect!</h2>
          <div className="space-y-4">
            <a href="mailto:sksahirbox4@gmail.com" className="flex items-center gap-3 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition">
              <Mail size={20} />
              <span className="text-sm">sksahirbox4@gmail.com</span>
            </a>
            <a href="tel:9800179809" className="flex items-center gap-3 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition">
              <Phone size={20} />
              <span className="text-sm">9800179809</span>
            </a>
            <a href="https://github.com/sahir999" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition">
              <Github size={20} />
              <span className="text-sm">github.com/sahir999</span>
            </a>
            <a href="https://linkedin.com/in/sk-sahir-box-3b611a228" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition">
              <Linkedin size={20} />
              <span className="text-sm">LinkedIn Profile</span>
            </a>
          </div>
        </div>
      )
    }
  ];

  const posts = [
    {
      id: 1,
      type: 'experience',
      title: 'Software Engineer @ Web Spiders',
      date: 'April 2025 - Present',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=800&fit=crop',
      description: 'Building responsive web applications using Next.js and React.js. Integrating REST APIs and implementing efficient state management.',
      tags: ['Next.js', 'React', 'TypeScript', 'Redux']
    },
    {
      id: 2,
      type: 'project',
      title: 'Gecko AI Recruitment Agent',
      date: 'Recent Project',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop',
      description: 'AI-powered recruitment platform that conducts automated phone interviews with real-time scoring and analytics.',
      tags: ['React', 'TypeScript', 'Zustand', 'AI']
    },
    {
      id: 3,
      type: 'project',
      title: 'ThinkFast - Online Exam Portal',
      date: 'Featured Project',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=800&fit=crop',
      description: 'Dynamic exam platform with multiple categories and instant scorecards. Built with React and TypeScript.',
      tags: ['React', 'TypeScript', 'API Integration']
    },
    {
      id: 4,
      type: 'education',
      title: 'B.E. - Electronics & Communication',
      date: '2020 - 2024',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=800&fit=crop',
      description: 'University Institute Of Technology, Burdwan University. CGPA: 8.26. Graduated with First Class Honours.',
      tags: ['ECE', 'Honours', 'CGPA 8.26']
    },
    {
      id: 5,
      type: 'certificate',
      title: 'Frontend Development Certification',
      date: 'EjobIndia',
      image: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=800&fit=crop',
      description: 'Completed comprehensive training in React and React Native, gaining expertise in Redux, Context API, Hooks, and React Router.',
      tags: ['React', 'React Native', 'Redux']
    },
    {
      id: 6,
      type: 'achievement',
      title: 'Campus Ambassador - IIT KGP',
      date: 'Kshitij Program',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&h=800&fit=crop',
      description: 'Organized technical assessments and promoted tech events, fostering strong on-campus tech community.',
      tags: ['Leadership', 'Tech Events', 'IIT KGP']
    }
  ];

  const toggleLike = (postId: number) => {
    setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleSave = (postId: number) => {
    setSavedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const openStory = (index: number) => {
    setCurrentStory(index);
    setShowStory(true);
  };

  const nextStory = () => {
    if (currentStory < storyContent.length - 1) {
      setCurrentStory(currentStory + 1);
    } else {
      setShowStory(false);
    }
  };

  const prevStory = () => {
    if (currentStory > 0) {
      setCurrentStory(currentStory - 1);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Story Viewer */}
      {showStory && (
        <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
          <button onClick={() => setShowStory(false)} className="absolute top-4 right-4 z-10">
            <X size={32} />
          </button>

          {/* Story Progress Bars */}
          <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
            {storyContent.map((_, idx) => (
              <div key={idx} className="flex-1 h-0.5 bg-white/30 rounded">
                <div className={`h-full bg-white rounded transition-all duration-300 ${idx === currentStory ? 'w-full' : idx < currentStory ? 'w-full' : 'w-0'}`} />
              </div>
            ))}
          </div>

          {/* Story Navigation */}
          <button onClick={prevStory} className="absolute left-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white">
            <div className="w-12 h-12" />
          </button>
          <button onClick={nextStory} className="absolute right-4 top-1/2 -translate-y-1/2 z-10 text-white/70 hover:text-white">
            <div className="w-12 h-12" />
          </button>

          {/* Story Content */}
          <div onClick={nextStory} className="w-full max-w-md h-full flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 p-8 cursor-pointer">
            <div className="text-white">
              {storyContent[currentStory].content}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 bg-black border-b border-gray-800 z-40">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">SahirBox.dev</h1>
          <div className="flex gap-4">
            <a href="https://github.com/sahir999" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
              <Github size={24} />
            </a>
            <a href="https://linkedin.com/in/sk-sahir-box-3b611a228" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400 transition">
              <Linkedin size={24} />
            </a>
          </div>
        </div>
      </header>

      {/* Stories Section */}
      <div className="max-w-4xl mx-auto px-4 py-6 overflow-x-auto">
        <div className="flex gap-4">
          {stories.map((story, index) => (
            <button
              key={story.id}
              onClick={() => openStory(index)}
              className="flex flex-col items-center gap-2 flex-shrink-0"
            >
              <div className={`w-20 h-20 rounded-full bg-gradient-to-tr ${story.gradient} p-0.5`}>
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${story.gradient} flex items-center justify-center text-white font-bold text-sm cursor-pointer`}>
                    {story.title.charAt(0)}
                  </div>
                </div>
              </div>
              <span className="text-xs">{story.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Profile Section */}
      <div className="max-w-4xl mx-auto px-4 py-6 border-b border-gray-800">
        <div className="flex items-start gap-8">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 p-1">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-4xl cursor-pointer">
                SS
              </div>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-semibold mb-2">Sk Sahir Box</h2>
            <div className="flex gap-8 mb-4">
              <div className="text-center">
                <div className="font-semibold">{posts.length}</div>
                <div className="text-sm text-gray-400">posts</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">2k+</div>
                <div className="text-sm text-gray-400">lines of code</div>
              </div>
              <div className="text-center">
                <div className="font-semibold">5+</div>
                <div className="text-sm text-gray-400">projects</div>
              </div>
            </div>
            <div className="space-y-1">
              <p className="font-semibold">Frontend Developer @ Web Spiders</p>
              <p className="text-sm text-gray-300">React.js | Next.js | TypeScript | React Native</p>
              <p className="text-sm text-gray-400">🎓 B.E. ECE - 8.26 CGPA</p>
              <p className="text-sm text-gray-400">📍 Kolkata, West Bengal</p>
              <a href="mailto:sksahirbox4@gmail.com" className="text-sm text-blue-400 hover:underline block">
                sksahirbox4@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-4xl mx-auto border-b border-gray-800">
        <div className="flex justify-around">
          <button
            onClick={() => setActiveTab('posts')}
            className={`py-4 px-6 flex items-center gap-2 border-t-2 transition ${activeTab === 'posts' ? 'border-white' : 'border-transparent text-gray-400'
              }`}
          >
            <Code size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">Projects</span>
          </button>
          <button
            onClick={() => setActiveTab('saved')}
            className={`py-4 px-6 flex items-center gap-2 border-t-2 transition ${activeTab === 'saved' ? 'border-white' : 'border-transparent text-gray-400'
              }`}
          >
            <Bookmark size={20} />
            <span className="text-sm font-semibold uppercase tracking-wider">Saved</span>
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="space-y-8">
          {posts
            .filter(post => activeTab === 'posts' || savedPosts[post.id])
            .map((post) => (
              <article key={post.id} className="border border-gray-800 rounded-lg overflow-hidden">
                {/* Post Header */}
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                      SS
                    </div>
                    <div>
                      <p className="font-semibold text-sm">sahirbox.dev</p>
                      <p className="text-xs text-gray-400">{post.date}</p>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-white">
                    <Menu size={20} />
                  </button>
                </div>

                {/* Post Image */}
                <div className="aspect-square bg-gray-900">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>

                {/* Post Actions */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-4">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className="hover:text-gray-400 transition"
                      >
                        <Heart
                          size={24}
                          fill={likedPosts[post.id] ? 'currentColor' : 'none'}
                          className={likedPosts[post.id] ? 'text-red-500' : ''}
                        />
                      </button>
                      <button className="hover:text-gray-400 transition">
                        <MessageCircle size={24} />
                      </button>
                      <button className="hover:text-gray-400 transition">
                        <Send size={24} />
                      </button>
                    </div>
                    <button
                      onClick={() => toggleSave(post.id)}
                      className="hover:text-gray-400 transition"
                    >
                      <Bookmark
                        size={24}
                        fill={savedPosts[post.id] ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Post Content */}
                  <div className="space-y-2">
                    <p className="font-semibold">{post.title}</p>
                    <p className="text-sm text-gray-300">{post.description}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs bg-gray-800 px-3 py-1 rounded-full text-blue-400">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 md:hidden">
        <div className="flex justify-around py-3">
          <button className="p-2"><Home size={24} /></button>
          <button className="p-2"><Search size={24} /></button>
          <button className="p-2"><PlusSquare size={24} /></button>
          <button className="p-2"><Heart size={24} /></button>
          <button className="p-2"><User size={24} /></button>
        </div>
      </nav>
    </div>
  );
}