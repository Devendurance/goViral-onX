import React, { useState } from 'react';
import { Sparkles, TrendingUp, Zap, CheckCircle2, AlertCircle, Info } from 'lucide-react';

type ContentType = 'long-form' | 'short-post' | 'shitpost' | 'article' | null;

interface AnalysisResult {
  score: number;
  strengths: string[];
  improvements: string[];
  viralityFactors: {
    engagement: number;
    clarity: number;
    emotion: number;
    timing: number;
    hooks: number;
  };
}

function App() {
  const [selectedType, setSelectedType] = useState<ContentType>(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const contentTypes = [
    {
      id: 'long-form' as ContentType,
      name: 'Long Form Post',
      description: 'Detailed threads and stories (280+ chars)',
      icon: TrendingUp,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'short-post' as ContentType,
      name: 'Short Post',
      description: 'Quick takes and observations (<280 chars)',
      icon: Zap,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'shitpost' as ContentType,
      name: 'Shitpost',
      description: 'Memes and humorous content',
      icon: Sparkles,
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'article' as ContentType,
      name: 'Article',
      description: 'Long-form articles with title',
      icon: Info,
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const analyzeContent = () => {
    setAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const wordCount = content.split(/\s+/).length;
      const hasEmojis = /[\u{1F300}-\u{1F9FF}]/u.test(content);
      const hasHashtags = /#\w+/.test(content);
      const hasQuestion = /\?/.test(content);
      const hasNumbers = /\d+/.test(content);
      const hasCallToAction = /(check|click|read|share|follow|comment|reply)/i.test(content);
      
      // Calculate base score
      let baseScore = 50;
      
      // Adjust based on content type
      if (selectedType === 'short-post' && wordCount < 40) baseScore += 10;
      if (selectedType === 'long-form' && wordCount > 50) baseScore += 10;
      if (selectedType === 'shitpost' && hasEmojis) baseScore += 15;
      if (selectedType === 'article' && title.length > 0) baseScore += 10;
      
      // Engagement factors
      if (hasEmojis) baseScore += 5;
      if (hasHashtags) baseScore += 5;
      if (hasQuestion) baseScore += 8;
      if (hasNumbers) baseScore += 7;
      if (hasCallToAction) baseScore += 10;
      
      const score = Math.min(95, baseScore + Math.random() * 15);
      
      const strengths: string[] = [];
      const improvements: string[] = [];
      
      if (hasEmojis) strengths.push('Good use of emojis for visual appeal');
      if (hasHashtags) strengths.push('Hashtags included for discoverability');
      if (hasQuestion) strengths.push('Engaging question to spark conversation');
      if (hasCallToAction) strengths.push('Clear call-to-action present');
      
      if (!hasEmojis && selectedType !== 'article') improvements.push('Add 1-2 relevant emojis to increase engagement');
      if (!hasHashtags) improvements.push('Include 2-3 trending hashtags');
      if (!hasQuestion && selectedType === 'long-form') improvements.push('End with a question to encourage replies');
      if (!hasCallToAction) improvements.push('Add a clear call-to-action (e.g., "What do you think?")');
      if (wordCount < 10) improvements.push('Expand your content for more context');
      if (selectedType === 'article' && !title) improvements.push('Add a compelling title');
      
      setResult({
        score: Math.round(score),
        strengths,
        improvements,
        viralityFactors: {
          engagement: Math.min(100, score + Math.random() * 10),
          clarity: Math.min(100, score - 5 + Math.random() * 15),
          emotion: Math.min(100, score - 10 + Math.random() * 20),
          timing: Math.min(100, 60 + Math.random() * 30),
          hooks: Math.min(100, score - 8 + Math.random() * 18)
        }
      });
      
      setAnalyzing(false);
    }, 2000);
  };

  const resetAnalysis = () => {
    setSelectedType(null);
    setContent('');
    setTitle('');
    setResult(null);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-500';
    if (score >= 60) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-gray-800 backdrop-blur-sm bg-gray-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/50">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Go viral on X
                  </h1>
                  <p className="text-sm text-gray-400">AI-Powered Virality Analyzer</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-400">
                <TrendingUp className="w-4 h-4" />
                <span>Analyze • Optimize • Dominate</span>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {!selectedType ? (
            // Content Type Selection
            <div className="space-y-8">
              <div className="text-center space-y-4">
                <h2 className="text-4xl sm:text-5xl font-bold">
                  What type of content are you creating?
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                  Select your content format and let our AI analyze its viral potential
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                {contentTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setSelectedType(type.id)}
                      className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1"
                    >
                      <div className={`w-16 h-16 bg-gradient-to-br ${type.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:shadow-2xl transition-shadow duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{type.name}</h3>
                      <p className="text-gray-400 text-sm">{type.description}</p>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 rounded-2xl transition-all duration-300"></div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : !result ? (
            // Content Input
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">
                    {contentTypes.find(t => t.id === selectedType)?.name}
                  </h2>
                  <p className="text-gray-400">
                    Paste your content below for AI-powered analysis
                  </p>
                </div>
                <button
                  onClick={resetAnalysis}
                  className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
                >
                  Change Type
                </button>
              </div>

              <div className="space-y-6">
                {selectedType === 'article' && (
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-300">
                      Article Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Enter your compelling title..."
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Content
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Paste your content here..."
                    rows={12}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
                  />
                  <div className="flex justify-between items-center mt-2 text-sm text-gray-400">
                    <span>{content.split(/\s+/).filter(w => w).length} words</span>
                    <span>{content.length} characters</span>
                  </div>
                </div>

                <button
                  onClick={analyzeContent}
                  disabled={!content.trim() || analyzing}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 disabled:from-gray-700 disabled:to-gray-700 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 hover:shadow-2xl disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {analyzing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Analyzing...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Analyze Virality</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            // Results
            <div className="max-w-5xl mx-auto space-y-8">
              <div className="text-center space-y-4">
                <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br ${getScoreGradient(result.score)} shadow-2xl`}>
                  <div className="text-5xl font-bold">{result.score}</div>
                </div>
                <h2 className="text-4xl font-bold">Virality Score</h2>
                <p className="text-xl text-gray-400">
                  {result.score >= 80 ? 'Excellent! High viral potential 🚀' : 
                   result.score >= 60 ? 'Good! Some improvements needed 💡' : 
                   'Needs work. Follow the suggestions below 📝'}
                </p>
              </div>

              {/* Virality Factors */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-6">Virality Factors</h3>
                <div className="space-y-4">
                  {Object.entries(result.viralityFactors).map(([key, value]) => (
                    <div key={key}>
                      <div className="flex justify-between mb-2">
                        <span className="capitalize text-gray-300">{key}</span>
                        <span className={getScoreColor(value)}>{Math.round(value)}%</span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full bg-gradient-to-r ${getScoreGradient(value)} transition-all duration-1000`}
                          style={{ width: `${value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Strengths */}
                {result.strengths.length > 0 && (
                  <div className="bg-green-900/20 border border-green-700/50 rounded-2xl p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                      <h3 className="text-xl font-bold text-green-400">Strengths</h3>
                    </div>
                    <ul className="space-y-3">
                      {result.strengths.map((strength, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-green-400 mt-1">•</span>
                          <span className="text-gray-300">{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Improvements */}
                {result.improvements.length > 0 && (
                  <div className="bg-orange-900/20 border border-orange-700/50 rounded-2xl p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <AlertCircle className="w-6 h-6 text-orange-400" />
                      <h3 className="text-xl font-bold text-orange-400">Improvements</h3>
                    </div>
                    <ul className="space-y-3">
                      {result.improvements.map((improvement, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-orange-400 mt-1">•</span>
                          <span className="text-gray-300">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={resetAnalysis}
                  className="flex-1 py-4 bg-gray-800 hover:bg-gray-700 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-gray-900/50"
                >
                  Analyze New Content
                </button>
                <button
                  onClick={() => {
                    setResult(null);
                    setContent('');
                    setTitle('');
                  }}
                  className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 hover:shadow-2xl"
                >
                  Try Again with Same Type
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-400 text-sm">
              <p>Powered by AI • Built for X creators • Make every post count</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
