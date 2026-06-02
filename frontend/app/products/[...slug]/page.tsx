'use client'

import { use } from "react";
import { motion, Variants } from "framer-motion";
import Link from 'next/link'
import { ArrowLeft, TrendingUp, BarChart3, PieChart, Zap, Shield, Globe, CheckCircle2 } from 'lucide-react'
import { LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'


const productsData: Record<string, any> = {
  'prisma/global-growth-prisma': {
    name: 'Global Growth Prisma',
    description: 'A diversified global equity portfolio focusing on high-growth companies across developed and emerging markets. Built with rigorous quantitative research and thoughtful product design.',
    category: 'Equity',
    returnRate: '18.5%',
    risk: 'Medium',
    minInvestment: '₹10,000',
    expenseRatio: '1.2%',
    inceptionDate: 'Jan 2021',
    aum: '₹250 Cr',
    features: [
      'Diversified across 40+ global markets',
      'Expert research and quantitative analysis',
      'Monthly portfolio rebalancing',
      'Transparent fee structure',
      'Tax-efficient investing',
      '24/7 customer support'
    ]
  },
  'prisma/value-prisma': {
    name: 'Value Prisma',
    description: 'Focus on undervalued companies with strong fundamentals and potential for long-term growth.',
    category: 'Equity',
    returnRate: '15.2%',
    risk: 'Low',
    minInvestment: '₹10,000',
    expenseRatio: '1.0%',
    inceptionDate: 'Mar 2021',
    aum: '₹180 Cr',
    features: [
      'Value investing strategy',
      'Margin of safety focus',
      'High-quality companies',
      'Low volatility',
      'Dividend paying',
      'Long-term capital appreciation'
    ]
  },
  'prisma/income-prisma': {
    name: 'Income Prisma',
    description: 'Steady income through dividend-paying stocks and bonds with capital preservation.',
    category: 'Income',
    returnRate: '9.8%',
    risk: 'Low',
    minInvestment: '₹5,000',
    expenseRatio: '0.9%',
    inceptionDate: 'Jun 2021',
    aum: '₹120 Cr',
    features: [
      'Regular dividend income',
      'Bond and equity mix',
      'Capital preservation focus',
      'Low risk',
      'Monthly payouts',
      'Low expense ratio'
    ]
  },
  'prisma/tech-prisma': {
    name: 'Tech Prisma',
    description: 'Exposure to innovative technology companies worldwide with high growth potential.',
    category: 'Sector',
    returnRate: '24.3%',
    risk: 'High',
    minInvestment: '₹15,000',
    expenseRatio: '1.5%',
    inceptionDate: 'Sep 2021',
    aum: '₹300 Cr',
    features: [
      'Technology sector focus',
      'Innovation-driven',
      'Global tech leaders',
      'High growth potential',
      'Active management',
      'Sector diversification'
    ]
  },
  'prisma/esg-prisma': {
    name: 'ESG Prisma',
    description: 'Invest in companies with strong environmental, social, and governance practices.',
    category: 'ESG',
    returnRate: '16.7%',
    risk: 'Medium',
    minInvestment: '₹10,000',
    expenseRatio: '1.1%',
    inceptionDate: 'Jan 2022',
    aum: '₹150 Cr',
    features: [
      'ESG-compliant companies',
      'Socially responsible',
      'Sustainable investing',
      'Positive impact',
      'Global ESG leaders',
      'Strong governance'
    ]
  },
  'prisma/conservative-prisma': {
    name: 'Conservative Prisma',
    description: 'Capital preservation with stable, low-risk investments for risk-averse investors.',
    category: 'Conservative',
    returnRate: '7.5%',
    risk: 'Very Low',
    minInvestment: '₹5,000',
    expenseRatio: '0.8%',
    inceptionDate: 'Apr 2022',
    aum: '₹100 Cr',
    features: [
      'Capital preservation',
      'Very low risk',
      'Stable returns',
      'High-quality bonds',
      'Blue-chip equities',
      'Low volatility'
    ]
  }
}

const performanceData = [
  { month: 'Jan', value: 100 },
  { month: 'Feb', value: 105 },
  { month: 'Mar', value: 103 },
  { month: 'Apr', value: 112 },
  { month: 'May', value: 118 },
  { month: 'Jun', value: 125 },
  { month: 'Jul', value: 130 },
  { month: 'Aug', value: 128 },
  { month: 'Sep', value: 135 },
  { month: 'Oct', value: 142 },
  { month: 'Nov', value: 148 },
  { month: 'Dec', value: 158 }
]

const allocationData = [
  { name: 'US Equities', value: 40 },
  { name: 'EU Equities', value: 25 },
  { name: 'APAC Equities', value: 20 },
  { name: 'Bonds', value: 10 },
  { name: 'Cash', value: 5 }
]

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string[] }>}) {

  const { slug } = use(params);

  const slugKey = slug.join("/");
  const product = productsData[slugKey] || productsData['prisma/global-growth-prisma']

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  } satisfies Variants;

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/products" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Back to Products
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
        >
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                {product.category}
              </span>
              <span className="text-xs font-medium text-muted-foreground">
                Risk: {product.risk}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{product.name}</h1>
            <p className="text-xl text-muted-foreground mb-6">
              {product.description}
            </p>
            <Link href="/products">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-primary to-indigo-500 hover:from-primary-hover hover:to-indigo-600 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg shadow-primary/20"
              >
                Invest Now
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs text-muted-foreground mb-1">Annual Return</div>
                <div className="text-3xl font-bold gradient-text">{product.returnRate}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Min. Investment</div>
                <div className="text-3xl font-bold">{product.minInvestment}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">Expense Ratio</div>
                <div className="text-2xl font-bold">{product.expenseRatio}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground mb-1">AUM</div>
                <div className="text-2xl font-bold">{product.aum}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Performance</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#38bdf8"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
        >
          <motion.div variants={itemVariants} className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Key Features</h2>
            <ul className="space-y-4">
              {product.features.map((feature: string, idx: number) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Asset Allocation</h2>
            <div className="space-y-4">
              {allocationData.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-primary">{item.value}%</span>
                  </div>
                  <div className="h-2 bg-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="h-full bg-gradient-to-r from-primary to-indigo-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary/20 to-indigo-500/20 border border-primary/30 rounded-3xl p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to invest in {product.name}?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
            Start your global investing journey today with a minimum investment of just {product.minInvestment}.
          </p>
          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary to-indigo-500 hover:from-primary-hover hover:to-indigo-600 text-white px-10 py-4 rounded-full font-medium text-lg shadow-lg shadow-primary/20"
            >
              Invest Now
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
