'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Globe, TrendingUp, Users, Building2, Phone, Mail, MapPin } from 'lucide-react';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className={`font-bold text-lg transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                  湖南中证国际贸易
                </span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['首页', '关于我们', '核心业务', '联系我们'].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(['hero', 'about', 'services', 'contact'][index])}
                  className={`font-medium transition-colors hover:text-blue-400 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className={isScrolled ? 'text-gray-900' : 'text-white'} size={24} />
              ) : (
                <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              {['首页', '关于我们', '核心业务', '联系我们'].map((item, index) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(['hero', 'about', 'services', 'contact'][index])}
                  className="block w-full text-left py-2 text-gray-700 font-medium hover:text-blue-600"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950">
          {/* Decorative Elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl"></div>
          </div>
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
          {/* World Map Abstract Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 1200 600">
            <path d="M100,300 Q300,200 500,300 T900,300" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
            <path d="M200,400 Q400,300 600,400 T1000,350" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" fill="none" />
            <circle cx="300" cy="250" r="4" fill="rgba(255,255,255,0.5)" />
            <circle cx="600" cy="300" r="4" fill="rgba(255,255,255,0.5)" />
            <circle cx="900" cy="280" r="4" fill="rgba(255,255,255,0.5)" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8">
            <Globe className="w-4 h-4 text-blue-300 mr-2" />
            <span className="text-blue-200 text-sm font-medium">全球化贸易服务</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            湖南中证国际
            <br />
            <span className="text-blue-300">贸易有限公司</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            专注于国际进出口贸易、供应链管理与跨境投资的专业化企业
            <br className="hidden md:block" />
            致力于为客户提供优质的全球化商贸服务
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('services')}
              className="group px-8 py-4 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-all flex items-center"
            >
              了解更多业务
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
            >
              联系我们
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: '年贸易额', value: '50亿+' },
              { label: '服务客户', value: '1000+' },
              { label: '合作国家', value: '30+' },
              { label: '行业经验', value: '15年+' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
                <span className="text-blue-800 font-medium">关于我们</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                值得信赖的
                <br />
                <span className="text-blue-600">全球化贸易伙伴</span>
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                湖南中证国际贸易有限公司是一家专业从事国际进出口贸易、供应链管理和跨境投资的企业。我们的控股子公司长郡证投资控股合伙企业，为公司的发展提供强有力的资本支持。
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                公司拥有一支经验丰富的专业团队，与全球多个国家和地区建立了稳定的贸易关系。我们始终坚持以客户需求为导向，以优质服务为核心，为客户创造更大的价值。
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: TrendingUp, title: '稳健发展', desc: '持续增长' },
                  { icon: Users, title: '专业团队', desc: '经验丰富' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white">
                <div className="text-6xl font-bold mb-4">15+</div>
                <div className="text-blue-200 text-lg mb-6">年行业深耕</div>
                <div className="space-y-4">
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="font-semibold mb-1">国际贸易</div>
                    <div className="text-sm text-blue-200">专业进出口服务</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="font-semibold mb-1">供应链管理</div>
                    <div className="text-sm text-blue-200">高效物流配送</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-4">
                    <div className="font-semibold mb-1">跨境投资</div>
                    <div className="text-sm text-blue-200">资本运作支持</div>
                  </div>
                </div>
              </div>
              {/* Decorative */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-100 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-6">
              <span className="text-blue-800 font-medium">核心业务</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              专业的全球化贸易服务
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              我们提供全方位的国际贸易解决方案，助力企业拓展全球市场
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: '国际进出口贸易',
                desc: '涵盖机械设备、电子产品、化工原料、纺织品等多个领域的专业进出口服务',
                features: ['多品类商品', '全球物流', '清关服务'],
              },
              {
                icon: TrendingUp,
                title: '供应链管理',
                desc: '提供从采购、生产到配送的全链条供应链解决方案，优化您的运营效率',
                features: ['采购优化', '库存管理', '配送网络'],
              },
              {
                icon: Users,
                title: '跨境投资',
                desc: '依托长郡证投资控股合伙企业的资本支持，为客户提供跨境投资服务',
                features: ['项目对接', '资本运作', '风险管控'],
              },
              {
                icon: Building2,
                title: '商务咨询',
                desc: '专业的国际贸易政策咨询、市场分析和商务谈判支持',
                features: ['政策解读', '市场分析', '谈判支持'],
              },
              {
                icon: Mail,
                title: '代理服务',
                desc: '提供进出口代理、退税办理、商检报关等一站式商务代理服务',
                features: ['进出口代理', '退税办理', '商检报关'],
              },
              {
                icon: Phone,
                title: '定制方案',
                desc: '根据客户需求量身定制专属的贸易解决方案，满足个性化业务需求',
                features: ['需求分析', '方案设计', '落地执行'],
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl hover:border-blue-200 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, fIndex) => (
                    <span
                      key={fIndex}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left */}
            <div className="text-white">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full mb-6">
                <span className="text-blue-200 font-medium">联系我们</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                开启您的
                <br />
                <span className="text-blue-300">全球化贸易之旅</span>
              </h2>
              <p className="text-blue-200 text-lg mb-8 leading-relaxed">
                无论您有任何业务咨询或合作意向，我们都期待与您交流。请随时联系我们，我们将尽快回复。
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building2 className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">公司名称</h4>
                    <p className="text-blue-200">湖南中证国际贸易有限公司</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">公司地址</h4>
                    <p className="text-blue-200">湖南省长沙市岳麓区</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">联系电话</h4>
                    <p className="text-blue-200">400-888-8888</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">电子邮箱</h4>
                    <p className="text-blue-200">contact@hnzzgm.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">在线留言</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">您的姓名</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="请输入您的姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">联系电话</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="请输入您的电话"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">电子邮箱</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="请输入您的邮箱"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">留言内容</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="请输入您的留言内容..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
                >
                  提交留言
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold">湖南中证国际贸易</span>
              </div>
              <p className="text-gray-400 text-sm">
                专业的全球化贸易服务商，为您提供优质的国际贸易、供应链管理和跨境投资服务。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">关于我们</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">核心业务</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">联系我们</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">控股子公司</h4>
              <p className="text-gray-400">长郡证投资控股合伙企业</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} 湖南中证国际贸易有限公司 版权所有</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
