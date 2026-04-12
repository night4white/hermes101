import { useState } from 'react';

const Docs = () => {
  const [activeSection, setActiveSection] = useState('intro');

  // 文档导航数据
  const navItems = [
    { id: 'intro', title: '简介', icon: '📖' },
    { id: 'hermes-agent', title: 'Hermes Agent', icon: '🤖' },
    { id: 'hermes-4-405b', title: 'Hermes 4 405B', icon: '🧠' },
    { id: 'installation', title: '安装部署', icon: '💾' },
    { id: 'basic-usage', title: '基本使用', icon: '📝' },
    { id: 'advanced', title: '高级特性', icon: '⚡' },
    { id: 'vs-openclaw', title: 'vs OpenClaw', icon: '⚖️' },
    { id: 'troubleshooting', title: '故障排除', icon: '🔍' }
  ];

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8">
          {/* 左侧导航 */}
          <div className="md:w-1/4 lg:w-1/5">
            <div className="sticky top-24 bg-white rounded-xl shadow-md p-4">
              <h2 className="text-xl font-bold mb-4 text-blue-800">文档导航</h2>
              <nav>
                <ul className="space-y-2">
                  {navItems.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => setActiveSection(item.id)}
                        className={`w-full text-left px-4 py-2 rounded-lg flex items-center space-x-2 transition ${activeSection === item.id ? 'bg-blue-100 text-blue-800 font-medium' : 'text-gray-600 hover:bg-gray-100'}`}
                      >
                        <span>{item.icon}</span>
                        <span>{item.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* 右侧内容区 */}
          <div className="md:w-3/4 lg:w-4/5">
            <div className="bg-white rounded-xl shadow-md p-8">
              {/* 简介部分 */}
              {activeSection === 'intro' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">Hermes 简介</h1>
                  <p className="text-gray-700 mb-6">
                    Hermes 生态包含两个主要项目，由 Nous Research 团队开发：
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                      <h2 className="text-2xl font-bold mb-4 text-blue-900">🤖 Hermes Agent</h2>
                      <p className="text-gray-700 mb-4">
                        一个会自我进化的 AI 助手框架，从2026年2月底正式开源，短短2个月内 GitHub 星标突破 4.7万+，直接登顶 GitHub Trending 全站第一！
                      </p>
                      <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>自动学习：完成任务后自动创建 Skill</li>
                        <li>跨会话记忆：重启不丢失</li>
                        <li>本地部署：保护数据隐私</li>
                        <li>多模型支持：OpenRouter、OpenAI、Claude、本地 Ollama 都可</li>
                      </ul>
                    </div>
                    
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                      <h2 className="text-2xl font-bold mb-4 text-purple-900">🧠 Hermes 4 405B</h2>
                      <p className="text-gray-700 mb-4">
                        基于 Llama-3.1-405B 精心微调的强大语言模型，拥有惊人的 4050 亿个参数，在数学、编程、STEM 领域表现卓越。
                      </p>
                      <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>混合推理模式：快速响应和详细分析之间切换</li>
                        <li>4050亿参数：强大的计算能力</li>
                        <li>600亿训练token：高质量指令调优数据</li>
                        <li>大上下文窗口：处理大量文档</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Hermes Agent 部分 */}
              {activeSection === 'hermes-agent' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">🤖 Hermes Agent 详解</h1>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">核心架构</h2>
                  <p className="text-gray-700 mb-6">
                    与围绕多 Agent 编排设计的 OpenClaw 不同，Hermes 回归了单 Agent 架构。它是一个运行在持久循环中的单 Agent 系统，没有编排层，也没有多 Agent 集群。
                  </p>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">核心能力</h2>
                  
                  <div className="space-y-6 mb-8">
                    <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
                      <h3 className="text-xl font-semibold mb-3 text-yellow-800">🧠 自进化闭环</h3>
                      <p className="text-gray-700 mb-3">
                        这是 Hermes 最核心的差异化能力。完成复杂任务后，Agent 会自动提取经验并创建 Skill，下次遇到类似任务时自动调用。Skills 在使用过程中还会自我优化。配合 FTS5 全文搜索 + LLM 摘要的跨会话记忆系统，Agent 越用越强。
                      </p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                      <h3 className="text-xl font-semibold mb-3 text-blue-800">🔀 模型无关架构</h3>
                      <p className="text-gray-700 mb-3">
                        不绑定任何模型提供商。通过 hermes model 命令一键切换：Nous Portal、OpenRouter（200+ 模型）、Z.ai/GLM、Kimi/Moonshot、MiniMax、OpenAI，或自定义端点。不存在供应商锁定。
                      </p>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                      <h3 className="text-xl font-semibold mb-3 text-green-800">🌐 6 平台 × 6 执行环境</h3>
                      <p className="text-gray-700 mb-2">
                        <strong>消息平台：</strong>Telegram · Discord · Slack · WhatsApp · Signal · Email
                      </p>
                      <p className="text-gray-700">
                        <strong>执行环境：</strong>本地 · Docker · SSH · Daytona · Singularity · Modal
                      </p>
                    </div>
                    
                    <div className="bg-red-50 rounded-lg p-6 border border-red-200">
                      <h3 className="text-xl font-semibold mb-3 text-red-800">🔧 40+ 内置工具 + MCP 集成</h3>
                      <p className="text-gray-700">
                        内置 40+ 工具，支持可配置工具集。通过 MCP（Model Context Protocol）扩展能力。支持子 Agent 生成并行处理多个工作流。内置 Cron 调度器实现定时任务自动化。
                      </p>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">四层记忆架构</h2>
                  <p className="text-gray-700 mb-4">
                    为了避免记忆越积越乱，Hermes 把记忆拆成了四层，而不是全部塞进同一个记忆存储里：
                  </p>
                  <ol className="list-decimal pl-6 text-gray-700 space-y-2 mb-6">
                    <li><strong>提示记忆（Prompt Memory）</strong>：也就是 MEMORY.md 和 USER.md。这部分内容会在每次 session 一开始自动加载，属于常驻上下文。</li>
                    <li><strong>会话记忆（Session Memory）</strong>：当前会话的对话历史，使用 SQLite + FTS5 全文检索。</li>
                    <li><strong>长期记忆（Long-term Memory）</strong>：跨会话的关键信息，由 LLM 自动摘要。</li>
                    <li><strong>技能库（Skill Library）</strong>：自动学习到的可复用工作流。</li>
                  </ol>
                </div>
              )}

              {/* Hermes 4 405B 部分 */}
              {activeSection === 'hermes-4-405b' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">🧠 Hermes 4 405B 详解</h1>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">技术规格</h2>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                    <li><strong>基础架构：</strong>基于 Llama-3.1-405B 制造</li>
                    <li><strong>参数数量：</strong>惊人的 4050 亿个参数</li>
                    <li><strong>训练数据：</strong>使用约 600 亿个高质量训练标记进行指令调整</li>
                  </ul>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">性能基准测试</h2>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-6">
                    <li><strong>数学与逻辑：</strong>表现出卓越的性能，超越了以往的 Hermes 模型，并在复杂的数学、代码和逻辑推理任务中与领先的闭源模型直接竞争。</li>
                    <li><strong>STEM与创造力：</strong>在科学、技术、工程和数学领域表现出色，同时在创意写作方面也展现出强大的能力。</li>
                    <li><strong>总助理：</strong>适用于各种通用任务，在多轮对话中表现出高度的连贯性和对上下文的理解能力。</li>
                  </ul>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">主要特点</h2>
                  <div className="space-y-4 mb-6">
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <h3 className="font-semibold text-purple-800 mb-2">⚙️ 混合推理模式</h3>
                      <p className="text-gray-700">
                        用户可以使用指定的按钮轻松地在快速、直接的响应和详细的、基于追踪的推理过程之间切换，使用推理布尔标志。
                      </p>
                    </div>
                    
                    <div className="bg-pink-50 rounded-lg p-4 border border-pink-200">
                      <h3 className="font-semibold text-pink-800 mb-2">🎯 增强转向性能</h3>
                      <p className="text-gray-700">
                        提供无与伦比的定制性，显著改善了用户指导任务的对齐情况并降低了拒绝率，从而确保更精确、更可控的输出。
                      </p>
                    </div>
                    
                    <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
                      <h3 className="font-semibold text-indigo-800 mb-2">📜 大上下文窗口</h3>
                      <p className="text-gray-700">
                        经过精心设计，能够熟练处理大量文档并完成复杂的多步骤任务，始终保持卓越的连贯性和准确性。
                      </p>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">API 定价</h2>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>输入：</strong>每百万个 Tokens 1.05 美元</li>
                    <li><strong>输出：</strong>每百万 Tokens 3.15 美元</li>
                  </ul>
                </div>
              )}

              {/* 安装部署部分 */}
              {activeSection === 'installation' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">💾 安装部署</h1>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">Hermes Agent 一键安装</h2>
                  <p className="text-gray-700 mb-4">
                    官方给了一键安装脚本，真的就是一行命令（支持 Linux / macOS / WSL2）：
                  </p>
                  <div className="bg-gray-100 rounded-lg p-4 mb-6">
                    <pre className="text-sm text-gray-800">
                      <code>curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash</code>
                    </pre>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    然后刷新一下 shell 配置，再运行 hermes setup 跟着提示填个 API Key 就行。最后用 hermes doctor 检查一下，全是绿勾就算好了。
                  </p>
                  
                  <div className="bg-gray-100 rounded-lg p-4 mb-6">
                    <pre className="text-sm text-gray-800">
                      <code>
{`# 刷新 shell 配置
source ~/.zshrc  # 或者 source ~/.bashrc

# 完整配置向导
hermes setup

# 检查安装状态
hermes doctor

# 启动交互式 CLI
hermes

# 选择 LLM 提供商/模型
hermes model

# 从 OpenClaw 迁移
hermes claw migrate`}
                      </code>
                    </pre>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">部署方式</h2>
                  <ul className="list-disc pl-6 text-gray-700 space-y-2">
                    <li><strong>本地部署：</strong>在个人电脑上直接运行</li>
                    <li><strong>Docker：</strong>容器化部署，便于管理</li>
                    <li><strong>SSH 服务器：</strong>远程部署到服务器</li>
                    <li><strong>5 美元 VPS：</strong>配合 Ollama 本地推理，成本几乎为零</li>
                  </ul>
                </div>
              )}

              {/* 基本使用部分 */}
              {activeSection === 'basic-usage' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">📝 基本使用</h1>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">基础命令</h2>
                  <div className="bg-gray-100 rounded-lg p-4 mb-6">
                    <pre className="text-sm text-gray-800">
                      <code>
{`# 启动交互式 CLI
hermes

# 选择模型
hermes model

# 启动消息平台网关
hermes gateway

# 后台服务安装
hermes service install

# 检查健康状态
hermes doctor`}
                      </code>
                    </pre>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">实战案例</h2>
                  <div className="space-y-4 mb-6">
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <h3 className="font-semibold text-green-800 mb-2">📊 复杂任务自动化</h3>
                      <p className="text-gray-700">
                        把日历、Gmail 和 Todoist 的信息先汇总到一个分析步骤里，再把任务分派给 Claude Code，持续跟踪进度，同时回写到用户的 Obsidian vault——全程无需人工干预。
                      </p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <h3 className="font-semibold text-blue-800 mb-2">🤝 Agent 间协作</h3>
                      <p className="text-gray-700">
                        X 上有用户分享，他的 Hermes Agent 会自主给商业伙伴的 Hermes Agent 发消息，协同完成某项任务。
                      </p>
                    </div>
                    
                    <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                      <h3 className="font-semibold text-purple-800 mb-2">✍️ 写小说</h3>
                      <p className="text-gray-700">
                        Nous Research 联合创始人演示了使用 Hermes Agent 自主撰写 79,000 字的小说，跨多个迭代会话。
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* 高级特性部分 */}
              {activeSection === 'advanced' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">⚡ 高级特性</h1>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">推荐玩法</h2>
                  
                  <div className="space-y-6 mb-8">
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                      <h3 className="text-xl font-semibold mb-3 text-green-800">1. 开源全栈：GLM-5.1 + Hermes Agent</h3>
                      <p className="text-gray-700">
                        用 GLM-5.1（MIT 开源、SWE-Bench Pro 58.4）驱动 Hermes Agent，实现完全开源的 AI 编程栈。通过 OpenRouter 或 Z.ai API 接入，成本远低于 Claude Code。
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-200">
                      <h3 className="text-xl font-semibold mb-3 text-blue-800">2. Telegram 远程控制服务器</h3>
                      <p className="text-gray-700">
                        在服务器上部署 Hermes + Telegram Gateway，手机上随时发消息让 Agent 执行命令、查日志、部署代码。配合 Cron 调度器实现定时任务自动化。
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border border-purple-200">
                      <h3 className="text-xl font-semibold mb-3 text-purple-800">3. 用执行轨迹微调自己的模型</h3>
                      <p className="text-gray-700">
                        通过 tinker-atropos 子模块导出 RL 训练数据。让 Hermes 用大模型（如 Claude）完成任务，把轨迹用来微调小模型——逐步降低 API 成本。
                      </p>
                    </div>
                    
                    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
                      <h3 className="text-xl font-semibold mb-3 text-yellow-800">4. 多 Agent 并行工作流</h3>
                      <p className="text-gray-700">
                        通过 Subagent Spawning 让多个 Agent 并行处理不同任务。v0.6.0 新增的多 Profile 隔离支持同一台机器运行多个独立 Hermes 实例，各自独立配置和记忆——向"Agent 操作系统"演进。
                      </p>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">RL 训练轨迹生成</h2>
                  <p className="text-gray-700">
                    独特功能：Agent 的执行轨迹可以自动导出为 RL 训练数据（通过 tinker-atropos 子模块）。这意味着你可以用 Hermes 的工作记录来微调自己的模型——真正的数据飞轮。
                  </p>
                </div>
              )}

              {/* vs OpenClaw 部分 */}
              {activeSection === 'vs-openclaw' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">⚖️ Hermes vs OpenClaw</h1>
                  
                  <p className="text-gray-700 mb-6">
                    同为热门开源 AI Agent，Hermes 与 OpenClaw 在定位、能力、适用场景等方面截然不同。
                  </p>
                  
                  <div className="overflow-x-auto mb-8">
                    <table className="min-w-full bg-white border border-gray-200">
                      <thead>
                        <tr className="bg-blue-50">
                          <th className="py-3 px-4 border-b text-left text-blue-800">方面</th>
                          <th className="py-3 px-4 border-b text-left text-blue-800">Hermes</th>
                          <th className="py-3 px-4 border-b text-left text-blue-800">OpenClaw</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-3 px-4 border-b font-semibold">定位</td>
                          <td className="py-3 px-4 border-b">自进化助手，越用越强</td>
                          <td className="py-3 px-4 border-b">白盒可控的多平台集成工具</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="py-3 px-4 border-b font-semibold">技术栈</td>
                          <td className="py-3 px-4 border-b">Python，轻量</td>
                          <td className="py-3 px-4 border-b">TypeScript/Node.js，更企业级</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 border-b font-semibold">记忆</td>
                          <td className="py-3 px-4 border-b">自动分层存储，不用管</td>
                          <td className="py-3 px-4 border-b">需要手动维护几个 md 文件</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="py-3 px-4 border-b font-semibold">学习能力</td>
                          <td className="py-3 px-4 border-b">有，自动生成 Skill</td>
                          <td className="py-3 px-4 border-b">没有，Skill 得自己写</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 border-b font-semibold">安全</td>
                          <td className="py-3 px-4 border-b">出厂就有加固</td>
                          <td className="py-3 px-4 border-b">默认比较弱，后来修了很多漏洞</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="py-3 px-4 border-b font-semibold">部署</td>
                          <td className="py-3 px-4 border-b">一键脚本，2 分钟</td>
                          <td className="py-3 px-4 border-b">配置稍复杂</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 border-b font-semibold">适用</td>
                          <td className="py-3 px-4 border-b">个人/小团队，重复性工作</td>
                          <td className="py-3 px-4 border-b">企业级，多渠道集成</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">一句话总结</h2>
                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-800">
                      <h3 className="font-bold text-blue-900 mb-2">🤖 Hermes</h3>
                      <p className="text-gray-700">
                        像一位资深老同事，不用反复交代，越用越懂你，适合追求效率、不想折腾的个人与小团队。
                      </p>
                    </div>
                    <div className="bg-gray-100 rounded-xl p-6 border-l-4 border-gray-600">
                      <h3 className="font-bold text-gray-800 mb-2">🦞 OpenClaw</h3>
                      <p className="text-gray-700">
                        像一个可控新员工，行为完全透明可定制，但需手动培训，适合企业级多平台、强合规场景。
                      </p>
                    </div>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">从 OpenClaw 迁移</h2>
                  <p className="text-gray-700 mb-4">
                    官方还给了从 OpenClaw 迁移到 Hermes 办法。一行命令导入 OpenClaw 的 SOUL.md、MEMORY.md、用户创建的 Skills、命令白名单、消息设置、API Keys 和工作区指令：
                  </p>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <pre className="text-sm text-gray-800">
                      <code>hermes claw migrate</code>
                    </pre>
                  </div>
                </div>
              )}

              {/* 故障排除部分 */}
              {activeSection === 'troubleshooting' && (
                <div>
                  <h1 className="text-3xl font-bold mb-6 text-blue-800">🔍 故障排除</h1>
                  
                  <h2 className="text-2xl font-semibold mb-4 text-gray-800">常见问题</h2>
                  <div className="space-y-4">
                    <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                      <h3 className="font-semibold text-red-800 mb-2">安装失败</h3>
                      <p className="text-gray-700 mb-2">
                        确保您的系统符合要求，有足够的权限执行安装脚本。
                      </p>
                      <div className="bg-white rounded p-3">
                        <pre className="text-sm text-gray-800">
                          <code>hermes doctor</code>
                        </pre>
                      </div>
                    </div>
                    
                    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                      <h3 className="font-semibold text-yellow-800 mb-2">API 调用错误</h3>
                      <p className="text-gray-700">
                        检查 API Key 是否正确配置，网络连接是否正常。可以通过 hermes model 重新选择模型提供商。
                      </p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <h3 className="font-semibold text-blue-800 mb-2">记忆丢失</h3>
                      <p className="text-gray-700">
                        Hermes 使用 SQLite 存储记忆，检查 ~/.hermes/ 目录权限是否正确。
                      </p>
                    </div>
                    
                    <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                      <h3 className="font-semibold text-green-800 mb-2">Token 成本优化</h3>
                      <p className="text-gray-700">
                        有用户发现每次 API 调用里有 73% 都是固定开销。分享的降本方法：按平台拆分工具集，或者按需懒加载 skill。
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;
