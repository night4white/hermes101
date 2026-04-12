import { ArrowRight, Star, GitBranch, Zap, Shield, Database, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  // 内容分类数据
  const categories = [
    {
      id: 1,
      title: 'Hermes Agent',
      description: '会自我进化的AI助手框架，GitHub星标4.7万+',
      icon: '🤖',
      link: '/docs'
    },
    {
      id: 2,
      title: 'Hermes 4 405B',
      description: '基于Llama-3.1的强大语言模型，4050亿参数',
      icon: '🧠',
      link: '/docs'
    },
    {
      id: 3,
      title: '教程资源',
      description: '从基础到高级的Hermes学习教程和实战案例',
      icon: '🎓',
      link: '/resources'
    },
    {
      id: 4,
      title: '工具推荐',
      description: '与Hermes相关的开发工具和最佳实践',
      icon: '🛠️',
      link: '/resources'
    }
  ];

  // Hermes Agent核心特性
  const agentFeatures = [
    {
      id: 1,
      title: '自进化闭环',
      description: '完成任务后自动提取经验并创建可复用的Skill，越用越强',
      icon: <Zap className="w-6 h-6 text-yellow-500" />
    },
    {
      id: 2,
      title: '跨会话记忆',
      description: '使用FTS5全文搜索+LLM摘要的记忆系统，重启不丢失',
      icon: <Database className="w-6 h-6 text-blue-500" />
    },
    {
      id: 3,
      title: '模型无关',
      description: '支持OpenAI、Claude、GLM、Kimi等200+模型，无供应商锁定',
      icon: <Globe className="w-6 h-6 text-green-500" />
    },
    {
      id: 4,
      title: '安全加固',
      description: '沙箱隔离、注入扫描、凭证过滤，安全出厂自带',
      icon: <Shield className="w-6 h-6 text-red-500" />
    }
  ];

  // 最新资讯数据
  const news = [
    {
      id: 1,
      title: 'Hermes Agent GitHub 星标突破 4.7 万',
      date: '2026-04-10',
      description: 'Hermes Agent 从2月底开源以来，短短2个月内GitHub星标突破4.7万+，登顶GitHub Trending全站第一。'
    },
    {
      id: 2,
      title: 'Hermes 4 405B 正式发布',
      date: '2026-04-08',
      description: '基于Llama-3.1-405B的Hermes 4 405B正式发布，拥有4050亿参数，在数学、编程、STEM领域表现卓越。'
    },
    {
      id: 3,
      title: 'Hermes Agent 支持多平台网关',
      date: '2026-04-05',
      description: '新增Telegram、Discord、Slack、WhatsApp、Signal、Email六大消息平台支持，实现全渠道部署。'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-700 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6 space-x-2">
              <Star className="w-6 h-6 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">GitHub 4.7K+ Stars</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              欢迎来到 Hermes Hub
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              了解 Hermes - 会自我进化的 AI 助手和强大的语言模型
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link 
                to="/docs" 
                className="bg-white text-blue-900 px-10 py-4 rounded-full font-semibold hover:bg-blue-50 transition shadow-lg"
              >
                开始学习
              </Link>
              <Link 
                to="/resources" 
                className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-semibold hover:bg-white hover:bg-opacity-10 transition"
              >
                浏览资源
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Hermes Agent Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">Hermes Agent 核心能力</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            一个会自我进化的 AI 智能体，不只是编程助手，更是你的工作伙伴
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {agentFeatures.map((feature) => (
              <div key={feature.id} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-lg transition">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">探索 Hermes 生态</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <Link to={category.link} key={category.id}>
                <div className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition transform hover:-translate-y-2">
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{category.title}</h3>
                  <p className="text-gray-600 mb-4">{category.description}</p>
                  <div className="flex items-center text-blue-800 font-medium">
                    了解更多
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">最新资讯</h2>
          <div className="max-w-3xl mx-auto">
            {news.map((item) => (
              <div key={item.id} className="bg-white rounded-lg shadow-md p-6 mb-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                  <span className="text-sm text-gray-500">{item.date}</span>
                </div>
                <p className="text-gray-600 mt-2">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;