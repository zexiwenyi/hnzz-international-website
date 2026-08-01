'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Menu,
  X,
  ChevronRight,
  Globe,
  TrendingUp,
  Users,
  Building2,
  Phone,
  Mail,
  MapPin,
  BarChart3,
  ArrowRight,
  ChevronDown,
  Shield,
  Zap,
  Target,
} from 'lucide-react';
import { useServices, useNews, useCompany } from '@/hooks/useBitable';

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  // 从飞书多维表格获取数据
  const { services, isLoading: servicesLoading } = useServices();
  const { news, isLoading: newsLoading } = useNews();
  const { company, isLoading: companyLoading } = useCompany();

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

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactForm),
      });

      const result = await response.json();

      if (result.success) {
        setContactStatus('success');
        setContactForm({ name: '', phone: '', email: '', message: '' });
        setTimeout(() => setContactStatus('idle'), 3000);
      } else {
        setContactStatus('error');
        setTimeout(() => setContactStatus('idle'), 3000);
      }
    } catch (error) {
      console.error('提交失败:', error);
      setContactStatus('error');
      setTimeout(() => setContactStatus('idle'), 3000);
    }
  };

  const navItems = [
    { label: '首页', id: 'hero' },
    { label: '关于我们', id: 'about' },
    { label: '核心业务', id: 'services' },
    { label: '全球网络', id: 'global' },
    { label: '联系我们', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-md shadow-md'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-primary rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <span
                  className={`font-bold text-lg transition-colors ${
                    isScrolled ? 'text-foreground' : 'text-white'
                  }`}
                >
                  湖南中证国际贸易
                </span>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-medium transition-colors hover:text-primary ${
                    isScrolled ? 'text-muted-foreground' : 'text-white/80'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? (
                <X className={isScrolled ? 'text-foreground' : 'text-white'} size={24} />
              ) : (
                <Menu className={isScrolled ? 'text-foreground' : 'text-white'} size={24} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background border-t">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-2 text-foreground font-medium hover:text-primary"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/IMG_6712.PNG"
            alt="云端城市"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 border border-white/20">
            <Globe className="w-4 h-4 text-primary-foreground/80 mr-2" />
            <span className="text-primary-foreground/90 text-sm font-medium">
              全球化贸易服务
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            湖南中证国际
            <br />
            <span className="text-primary-foreground/70">贸易有限公司</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            专注于国际进出口贸易、供应链管理与跨境投资的专业化企业
            <br className="hidden md:block" />
            致力于为客户提供优质的全球化商贸服务
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('services')}
              className="group px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-all flex items-center shadow-lg"
            >
              了解更多业务
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              联系我们
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/50" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: '年贸易额', value: '50亿+' },
              { label: '服务客户', value: '1000+' },
              { label: '合作国家', value: '30+' },
              { label: '行业经验', value: '15年+' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Image Collage */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
                    <Image
                      src="/IMG_6714.PNG"
                      alt="现代建筑"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
                    <Image
                      src="/IMG_6709.PNG"
                      alt="商务会议"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
                    <Image
                      src="/IMG_6707.PNG"
                      alt="专业团队"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
                    <Image
                      src="/IMG_6708.PNG"
                      alt="数据分析"
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/10 rounded-full -z-10" />
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-primary/5 rounded-full -z-10" />
            </div>

            {/* Right Content */}
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
                <span className="text-primary font-medium text-sm">关于我们</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 leading-tight">
                中证国际
              </h2>
              <p className="text-muted-foreground text-sm mb-6">
                China Securities International Co., Ltd
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                湖南中证是一家集数据技术、数字科技、AI智能于一体，专注于中国各类宏观经济数据收集、分类、汇总、应用，并结合世界贸易综合数据，创新于数据价值的深度挖掘，高效的数据处理能力。
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                通过与长郡证投（海南）战略合作，在资本加持的基础上，运用其核心二级市场分析团队，结合自身技术团队打磨算法，自建AI大模型，对海量数据进行精准分析，为企业及个人投资决策提供有力依据。
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                湖南中证致力于打造智能化的数据服务平台，以敏锐的市场洞察力，助力各类经济主体把握市场动态，预测行业趋势。在数字经济的浪潮中，不断探索新的应用场景，将数据优势转化为服务于股东、客户的切实经济效益。
              </p>

              {/* Feature grid */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Shield, title: '稳健发展', desc: '持续增长' },
                  { icon: Users, title: '专业团队', desc: '经验丰富' },
                  { icon: Target, title: '精准定位', desc: '全球布局' },
                  { icon: Zap, title: '高效执行', desc: '快速响应' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
              <span className="text-primary font-medium text-sm">产品与服务</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              三大核心业务板块
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              以数据技术、数字科技、人工智能为核心支撑，为客户提供专业的数据服务
            </p>
          </div>

          {/* Service Cards with Images */}
          {servicesLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-card border border-border rounded-xl overflow-hidden animate-pulse">
                  <div className="h-48 bg-muted" />
                  <div className="p-6 space-y-4">
                    <div className="h-12 w-12 bg-muted rounded-xl" />
                    <div className="h-6 bg-muted rounded w-3/4" />
                    <div className="h-4 bg-muted rounded w-full" />
                    <div className="h-4 bg-muted rounded w-5/6" />
                  </div>
                </div>
              ))}
            </div>
          ) : services.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service: any) => {
                const iconMap: Record<string, any> = {
                  '宏观经济数据服务': BarChart3,
                  'AI智能投研服务': TrendingUp,
                  '跨境贸易数据服务': Globe,
                };
                const Icon = iconMap[service.title] || BarChart3;
                
                return (
                  <div
                    key={service.id}
                    className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-xl hover:border-primary/20 transition-all duration-300"
                  >
                    {/* Card Image */}
                    <div className="relative h-48 overflow-hidden">
                      {service.image ? (
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                    </div>
                    {/* Card Content */}
                    <div className="p-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 -mt-12 relative z-10 border-4 border-card">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                      <p className="text-muted-foreground mb-4 text-sm leading-relaxed">{service.description}</p>
                      {service.features && service.features.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {service.features.map((feature: string, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-primary/5 text-primary text-xs rounded-full border border-primary/10"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              暂无服务数据，请在飞书多维表格中添加服务信息
            </div>
          )}
        </div>
      </section>

      {/* Global Network Section */}
      <section id="global" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
                <span className="text-primary font-medium text-sm">全球网络</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                连接全球
                <br />
                <span className="text-primary">贸易无界</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                我们的业务网络覆盖全球30多个国家和地区，在主要贸易枢纽建立了紧密的合作关系。通过智能化的全球供应链体系，为客户打造高效、可靠的贸易通道。
              </p>

              {/* Region List */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { region: '亚太地区', desc: '中国 · 日本 · 韩国 · 东南亚' },
                  { region: '欧洲地区', desc: '德国 · 英国 · 法国 · 荷兰' },
                  { region: '北美地区', desc: '美国 · 加拿大 · 墨西哥' },
                  { region: '中东非洲', desc: '阿联酋 · 南非 · 埃及' },
                ].map((item) => (
                  <div
                    key={item.region}
                    className="p-4 bg-card rounded-lg border border-border hover:border-primary/20 transition-colors"
                  >
                    <h4 className="font-semibold text-foreground mb-1">{item.region}</h4>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('contact')}
                className="mt-8 group inline-flex items-center text-primary font-semibold hover:gap-2 transition-all"
              >
                了解全球布局
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right - Large Image */}
            <div className="space-y-6">
              <div className="relative rounded-xl overflow-hidden aspect-[16/10] shadow-lg">
                <Image
                  src="/IMG_6710.PNG"
                  alt="全球网络连接"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                  <Image
                    src="/IMG_6715.PNG"
                    alt="冰质世界地图"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                  <Image
                    src="/IMG_6711.PNG"
                    alt="商务数据"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / Image Banner Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/IMG_6714.PNG"
            alt="现代建筑"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            携手共进，创造未来
          </h2>
          <p className="text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            无论您是寻求国际贸易合作，还是需要专业的供应链解决方案，我们都是您值得信赖的伙伴。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="group px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-all flex items-center shadow-lg"
            >
              立即咨询
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
            >
              查看业务详情
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left */}
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
                <span className="text-primary font-medium text-sm">联系我们</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                开启您的
                <br />
                <span className="text-primary">全球化贸易之旅</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                无论您有任何业务咨询或合作意向，我们都期待与您交流。请随时联系我们，我们将尽快回复。
              </p>

              <div className="space-y-6">
                {[
                  {
                    icon: Building2,
                    title: '公司名称',
                    content: '湖南中证国际贸易有限公司',
                  },
                  {
                    icon: MapPin,
                    title: '公司地址',
                    content: '湖南省长沙市雨花区上河国际五江广场第五层',
                  },
                  {
                    icon: Phone,
                    title: '联系电话',
                    content: '13107006666',
                  },
                  {
                    icon: Mail,
                    title: '电子邮箱',
                    content: '13107006666@139.com',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6">在线留言</h3>
              <form className="space-y-5" onSubmit={handleContactSubmit}>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    您的姓名
                  </label>
                  <input
                    type="text"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground"
                    placeholder="请输入您的姓名"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    联系电话
                  </label>
                  <input
                    type="tel"
                    value={contactForm.phone}
                    onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground"
                    placeholder="请输入您的电话"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    电子邮箱
                  </label>
                  <input
                    type="email"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground"
                    placeholder="请输入您的邮箱"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    留言内容
                  </label>
                  <textarea
                    rows={4}
                    value={contactForm.message}
                    onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none bg-background text-foreground"
                    placeholder="请输入您的留言内容..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={contactStatus === 'submitting'}
                  className="w-full py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {contactStatus === 'submitting' ? '提交中...' : '提交留言'}
                </button>
                {contactStatus === 'success' && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                    提交成功，我们将尽快与您联系！
                  </div>
                )}
                {contactStatus === 'error' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    提交失败，请稍后重试
                  </div>
                )}
              </form>
            </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="font-bold">湖南中证国际贸易</span>
              </div>
              <p className="text-primary-foreground/60 text-sm">
                专业的全球化贸易服务商，为您提供优质的国际贸易、供应链管理和跨境投资服务。
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">快速链接</h4>
              <ul className="space-y-2 text-primary-foreground/60">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="hover:text-primary-foreground transition-colors"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">控股子公司</h4>
              <p className="text-primary-foreground/60">长郡证投资控股合伙企业</p>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10 pt-8 text-center text-primary-foreground/40 text-sm">
            <p>&copy; 2025 湖南中证国际贸易有限公司 版权所有</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
