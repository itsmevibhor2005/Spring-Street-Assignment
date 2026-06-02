'use client'

import { motion, Variants } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, TrendingUp, BarChart3, PieChart, Zap, Shield, Globe } from 'lucide-react'

const products = [
  {
    id: 'prisma-global-growth',
    slug: 'prisma/global-growth-prisma',
    name: 'Global Growth Prisma',
    description: 'A diversified global equity portfolio focusing on high-growth companies.',
    category: 'Equity',
    returnRate: '18.5%',
    risk: 'Medium',
    minInvestment: '₹10,000',
    icon: <TrendingUp className="w-10 h-10" />,
    color: 'from-primary/30 to-indigo-500/30'
  },
  {
    id: 'prisma-value',
    slug: 'prisma/value-prisma',
    name: 'Value Prisma',
    description: 'Focus on undervalued companies with strong fundamentals.',
    category: 'Equity',
    returnRate: '15.2%',
    risk: 'Low',
    minInvestment: '₹10,000',
    icon: <BarChart3 className="w-10 h-10" />,
    color: 'from-emerald-500/30 to-teal-500/30'
  },
  {
    id: 'prisma-income',
    slug: 'prisma/income-prisma',
    name: 'Income Prisma',
    description: 'Steady income through dividend-paying stocks and bonds.',
    category: 'Income',
    returnRate: '9.8%',
    risk: 'Low',
    minInvestment: '₹5,000',
    icon: <PieChart className="w-10 h-10" />,
    color: 'from-purple-500/30 to-pink-500/30'
  },
  {
    id: 'prisma-tech',
    slug: 'prisma/tech-prisma',
    name: 'Tech Prisma',
    description: 'Exposure to innovative technology companies worldwide.',
    category: 'Sector',
    returnRate: '24.3%',
    risk: 'High',
    minInvestment: '₹15,000',
    icon: <Zap className="w-10 h-10" />,
    color: 'from-orange-500/30 to-red-500/30'
  },
  {
    id: 'prisma-esg',
    slug: 'prisma/esg-prisma',
    name: 'ESG Prisma',
    description: 'Invest in companies with strong environmental, social, and governance practices.',
    category: 'ESG',
    returnRate: '16.7%',
    risk: 'Medium',
    minInvestment: '₹10,000',
    icon: <Globe className="w-10 h-10" />,
    color: 'from-green-500/30 to-emerald-500/30'
  },
  {
    id: 'prisma-conservative',
    slug: 'prisma/conservative-prisma',
    name: 'Conservative Prisma',
    description: 'Capital preservation with stable, low-risk investments.',
    category: 'Conservative',
    returnRate: '7.5%',
    risk: 'Very Low',
    minInvestment: '₹5,000',
    icon: <Shield className="w-10 h-10" />,
    color: 'from-slate-500/30 to-slate-600/30'
  }
]

export default function ProductsPage() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  } satisfies Variants;

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            Explore our range of carefully curated investment products designed for global growth.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="bg-card border border-border rounded-2xl overflow-hidden transition-all group hover:border-primary/50"
            >
              <div className={`bg-gradient-to-br ${product.color} p-8`}>
                <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl inline-block text-primary">
                  {product.icon}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    Risk: {product.risk}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  {product.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Annual Return</div>
                    <div className="text-xl font-bold gradient-text">{product.returnRate}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Min. Investment</div>
                    <div className="text-xl font-bold">{product.minInvestment}</div>
                  </div>
                </div>
                <Link href={`/products/${product.slug}`}>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-primary to-indigo-500 hover:from-primary-hover hover:to-indigo-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
