import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Copy, Check, ExternalLink } from 'lucide-react';

const Resources = () => {
  const [activeTab, setActiveTab] = useState('tutorials');
  const [copied, setCopied] = useState<string | null>(null);

  // 教程数据
  const tutorials = [
    {
      id: 1,
      title: 'Hermes Agent 2分钟快速入门',
      description: '从零开始，快速部署并使用Hermes Agent的极简指南',
      difficulty: '初级',
      duration: '5分钟',
      link: '/docs',
      section: 'installation'
    },
    {
      id: 2,
      title: '从OpenClaw迁移到Hermes',
      description: '完整的迁移指南，保留你的所有工作习惯',
      difficulty: '初级',
      duration: '15分钟',
      link: '/docs',
      section: 'vs-openclaw'
    },
    {
      id: 3,
      title: 'Hermes Agent 本地部署实战',
      description: '在个人电脑或VPS上部署完整的Hermes Agent环境',
      difficulty: '中级',
      duration: '1小时',
      link: '/docs',
      section: 'installation'
    },
    {
      id: 4,
      title: 'Telegram网关配置教程',
      description: '通过Telegram远程控制你的Hermes Agent',
      difficulty: '中级',
      duration: '45分钟',
      link: '/docs',
      section: 'basic-usage'
    },
    {
      id: 5,
      title: '多Agent并行工作流',
      description: '使用Subagent Spawning创建高效的并行任务处理',
      difficulty: '高级',
      duration: '2小时',
      link: '/docs',
      section: 'advanced'
    },
    {
      id: 6,
      title: 'RL训练轨迹导出与模型微调',
      description: '用Hermes的工作记录来微调自己的模型',
      difficulty: '高级',
      duration: '3小时',
      link: '/docs',
      section: 'advanced'
    }
  ];

  // 示例代码数据
  const examples = [
    {
      id: 1,
      title: '一键安装Hermes Agent',
      description: 'Linux/macOS/WSL2一键安装脚本',
      code: `# 一键安装
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash

# 刷新shell配置
source ~/.zshrc  # 或者 source ~/.bashrc

# 完整配置向导
hermes setup

# 检查安装状态
hermes doctor

# 启动交互式CLI
hermes`
    },
    {
      id: 2,
      title: '模型配置切换',
      description: '在不同的LLM提供商之间切换',
      code: `# 列出所有可用的模型提供商
hermes model list

# 选择模型提供商
hermes model select openrouter

# 配置OpenRouter API Key
hermes config set openrouter.api_key sk-or-...

# 选择具体模型
hermes model set nousresearch/hermes-4-405b

# 验证配置
hermes model test`
    },
    {
      id: 3,
      title: '从OpenClaw迁移',
      description: '一键迁移所有配置和Skills',
      code: `# 从OpenClaw迁移
hermes claw migrate

# 迁移特定内容
hermes claw migrate --skills-only
hermes claw migrate --memories-only

# 备份OpenClaw配置（在迁移前）
cp -r ~/.openclaw ~/.openclaw.backup

# 验证迁移结果
hermes doctor`
    },
    {
      id: 4,
      title: 'Telegram网关配置',
      description: '配置Telegram机器人与Hermes集成',
      code: `# 启动Telegram网关
hermes gateway telegram

# 配置Telegram Bot Token
hermes config set telegram.bot_token "123456789:ABCdefGHIjklMNOpqrsTUVwxyz"

# 设置允许的用户ID（可选）
hermes config set telegram.allowed_users "[123456789, 987654321]"

# 后台运行Telegram网关
hermes gateway telegram --daemon

# 查看网关日志
hermes gateway logs telegram`
    },
    {
      id: 5,
      title: '定时任务配置',
      description: '使用内置Cron调度器自动化任务',
      code: `# 添加定时任务
hermes cron add "daily-report" "0 9 * * *" "生成每日工作进度报告"

# 列出所有定时任务
hermes cron list

# 查看定时任务详情
hermes cron show daily-report

# 手动触发定时任务
hermes cron run daily-report

# 暂停定时任务
hermes cron pause daily-report

# 恢复定时任务
hermes cron resume daily-report

# 删除定时任务
hermes cron remove daily-report`
    },
    {
      id: 6,
      title: 'Skill管理',
      description: '管理自动生成的和自定义的Skills',
      code: `# 列出所有Skills
hermes skills list

# 查看Skill详情
hermes skills show "代码审查助手"

# 导出Skill
hermes skills export "代码审查助手" --output ~/skills/

# 导入Skill
hermes skills import ~/skills/code-review.skill

# 编辑Skill
hermes skills edit "代码审查助手"

# 禁用Skill（但保留）
hermes skills disable "代码审查助手"

# 启用Skill
hermes skills enable "代码审查助手"

# 删除Skill
hermes skills delete "旧的不需要的skill"`
    }
  ];

  // 工具推荐数据
  const tools = [
    {
      id: 1,
      name: 'Hermes Agent GitHub',
      description: '官方开源仓库，包含最新代码和文档',
      link: 'https://github.com/NousResearch/hermes-agent',
      category: '官方资源'
    },
    {
      id: 2,
      name: 'OpenRouter',
      description: '支持200+模型的API平台，完美配合Hermes使用',
      link: 'https://openrouter.ai',
      category: '模型API'
    },
    {
      id: 3,
      name: 'Ollama',
      description: '本地运行大模型，实现零成本推理',
      link: 'https://ollama.com',
      category: '本地部署'
    },
    {
      id: 4,
      name: 'LM Studio',
      description: '可视化的本地模型运行和测试工具',
      link: 'https://lmstudio.ai',
      category: '本地部署'
    },
    {
      id: 5,
      name: 'Hermes Function Calling',
      description: '官方函数调用标准和工具定义规范',
      link: 'https://github.com/NousResearch/Hermes-Function-Calling',
      category: '官方资源'
    },
    {
      id: 6,
      name: 'MCP Servers',
      description: 'Model Context Protocol服务器，扩展Hermes能力',
      link: 'https://modelcontextprotocol.io',
      category: '扩展工具'
    },
    {
      id: 7,
      name: 'tinker-atropos',
      description: 'RL训练轨迹导出子模块，用于模型微调',
      link: '#',
      category: '高级工具'
    },
    {
      id: 8,
      name: 'hermes-agent-self-evolution',
      description: '自进化提示优化子项目，使用DSPy + GEPA',
      link: '#',
      category: '高级工具'
    }
  ];

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-center text-blue-800">Hermes 资源中心</h1>
        <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
          全面的教程、实用的示例代码和精选的工具推荐，助你快速上手Hermes
        </p>

        {/* 标签页导航 */}
        <div className="flex flex-wrap justify-center mb-8 gap-2">
          <button
            onClick={() => setActiveTab('tutorials')}
            className={`px-6 py-3 rounded-full font-medium transition ${activeTab === 'tutorials' ? 'bg-blue-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            教程
          </button>
          <button
            onClick={() => setActiveTab('examples')}
            className={`px-6 py-3 rounded-full font-medium transition ${activeTab === 'examples' ? 'bg-blue-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            示例代码
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`px-6 py-3 rounded-full font-medium transition ${activeTab === 'tools' ? 'bg-blue-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            工具推荐
          </button>
        </div>

        {/* 教程部分 */}
        {activeTab === 'tutorials' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tutorials.map((tutorial) => (
              <Link to={tutorial.link} key={tutorial.id} className="block">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1 h-full">
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${tutorial.difficulty === '初级' ? 'bg-green-100 text-green-800' : tutorial.difficulty === '中级' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                        {tutorial.difficulty}
                      </span>
                      <span className="text-sm text-gray-500 flex items-center">
                        ⏱️ {tutorial.duration}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{tutorial.title}</h3>
                    <p className="text-gray-600 mb-4">{tutorial.description}</p>
                    <div className="inline-flex items-center text-blue-800 font-medium hover:underline">
                      开始学习
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* 示例代码部分 */}
        {activeTab === 'examples' && (
          <div className="space-y-8">
            {examples.map((example) => (
              <div key={example.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">{example.title}</h3>
                  <p className="text-gray-600 mb-4">{example.description}</p>
                  <div className="relative bg-gray-900 rounded-lg p-6">
                    <button
                      onClick={() => handleCopy(example.id.toString(), example.code)}
                      className="absolute top-3 right-3 p-2 bg-gray-800 rounded-md hover:bg-gray-700 transition text-gray-300 hover:text-white"
                      aria-label="复制代码"
                    >
                      {copied === example.id.toString() ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                    <pre className="text-sm text-green-300 whitespace-pre-wrap overflow-x-auto">
                      <code>{example.code}</code>
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 工具推荐部分 */}
        {activeTab === 'tools' && (
          <div>
            {/* 按类别分组显示工具 */}
            {['官方资源', '模型API', '本地部署', '扩展工具', '高级工具'].map((category) => (
              <div key={category} className="mb-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">{category}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tools.filter(tool => tool.category === category).map((tool) => (
                    <div key={tool.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border-l-4 border-blue-500">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-semibold mb-2 text-gray-800">{tool.name}</h3>
                          <p className="text-gray-600 mb-4">{tool.description}</p>
                        </div>
                      </div>
                      <a 
                        href={tool.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-800 font-medium hover:underline"
                      >
                        访问工具
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;
